// AI-assisted: ChatGPT helped structure the Promise.all, Promise.race, and Promise.allSettled examples.
// I understand that this file fetches multiple APIs at the same time and compares timings.

const apiEndpoints = {
  posts: "https://jsonplaceholder.typicode.com/posts/1",
  users: "https://jsonplaceholder.typicode.com/users/1",
  todos: "https://jsonplaceholder.typicode.com/todos/1"
};

async function fetchWithTiming(label, url) {
  const startTime = Date.now();
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${label} failed with HTTP ${response.status}`);
  }

  const data = await response.json();
  const endTime = Date.now();

  return {
    label,
    data,
    duration: endTime - startTime
  };
}

async function runPromiseAll() {
  console.log("=== Promise.all Results ===");

  const startTime = Date.now();

  const [postResult, userResult, todoResult] = await Promise.all([
    fetchWithTiming("posts", apiEndpoints.posts),
    fetchWithTiming("users", apiEndpoints.users),
    fetchWithTiming("todos", apiEndpoints.todos)
  ]);

  const endTime = Date.now();

  console.log("Post:", postResult.data);
  console.log("User:", userResult.data);
  console.log("Todo:", todoResult.data);
  console.log(`All completed in: ${endTime - startTime}ms`);

  return [postResult, userResult, todoResult];
}

async function runPromiseRace() {
  console.log("\n=== Promise.race Winner ===");

  const winner = await Promise.race([
    fetchWithTiming("posts", apiEndpoints.posts),
    fetchWithTiming("users", apiEndpoints.users),
    fetchWithTiming("todos", apiEndpoints.todos)
  ]);

  console.log(`Fastest API: ${winner.label} (${winner.duration}ms)`);
}

async function runPromiseAllSettled() {
  console.log("\n=== Promise.allSettled Results ===");

  const results = await Promise.allSettled([
    fetchWithTiming("posts", apiEndpoints.posts),
    fetchWithTiming("users", apiEndpoints.users),
    fetchWithTiming("todos", apiEndpoints.todos),
    fetchWithTiming("invalid", "https://jsonplaceholder.typicode.com/invalid-endpoint")
  ]);

  results.forEach((result, index) => {
    const labels = ["posts", "users", "todos", "invalid"];
    const label = labels[index];

    if (result.status === "fulfilled") {
      console.log(`${label}: fulfilled in ${result.value.duration}ms`);
    } else {
      console.log(`${label}: rejected - ${result.reason.message}`);
    }
  });
}

function displayIndividualTimings(results) {
  console.log("\n=== Individual Timings ===");

  results.forEach((result) => {
    console.log(`${result.label}: ${result.duration}ms`);
  });
}

async function runRaceAssignment() {
  try {
    const results = await runPromiseAll();
    await runPromiseRace();
    await runPromiseAllSettled();
    displayIndividualTimings(results);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

runRaceAssignment();
