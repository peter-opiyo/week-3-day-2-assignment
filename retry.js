function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, maxRetries = 3) {
  const startTime = Date.now();

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log(`Attempt ${attempt} of ${maxRetries}: Success!`);
      return data;
    } catch (error) {
      if (attempt === maxRetries) {
        const totalTime = Date.now() - startTime;
        console.log(`Attempt ${attempt} of ${maxRetries} failed.`);

        throw new Error(
          `Failed after ${maxRetries} attempts in ${totalTime}ms: ${error.message}`
        );
      }

      const waitTime = Math.pow(2, attempt - 1) * 1000;
      console.log(
        `Attempt ${attempt} of ${maxRetries} failed. Retrying in ${waitTime}ms...`
      );

      await delay(waitTime);
    }
  }
}

// Bonus Challenge: rate limiter
async function rateLimitedFetch(urls, maxConcurrent = 3) {
  const results = new Array(urls.length);
  let nextIndex = 0;
  let completed = 0;

  async function worker() {
    while (nextIndex < urls.length) {
      const currentIndex = nextIndex;
      nextIndex++;

      console.log(`Fetching ${currentIndex + 1} of ${urls.length} URLs...`);

      try {
        const response = await fetch(urls[currentIndex]);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        results[currentIndex] = {
          success: true,
          data: await response.json()
        };
      } catch (error) {
        results[currentIndex] = {
          success: false,
          error: error.message
        };
      }

      completed++;
      console.log(`Completed: ${completed}/${urls.length}`);
    }
  }

  const workers = Array.from(
    { length: Math.min(maxConcurrent, urls.length) },
    () => worker()
  );

  await Promise.all(workers);

  return results;
}

async function runRetryTests() {
  const validUrl = "https://jsonplaceholder.typicode.com/posts/1";
  const invalidUrl = "https://jsonplaceholder.typicode.com/nonexistent";

  console.log(`Fetching ${validUrl}...`);

  try {
    const data = await fetchWithRetry(validUrl, 3);
    console.log("Data:", data);
  } catch (error) {
    console.log("Error:", error.message);
  }

  console.log(`\nFetching ${invalidUrl}...`);

  try {
    const data = await fetchWithRetry(invalidUrl, 3);
    console.log("Data:", data);
  } catch (error) {
    console.log("Error:", error.message);
  }

  console.log("\n=== Bonus: Rate Limited Fetch ===");

  const urls = Array.from(
    { length: 10 },
    (_, index) => `https://jsonplaceholder.typicode.com/posts/${index + 1}`
  );

  const rateLimitedResults = await rateLimitedFetch(urls, 3);
  console.log(`Rate limited fetch completed with ${rateLimitedResults.length} results.`);
}

runRetryTests();
