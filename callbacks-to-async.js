// AI-assisted: ChatGPT helped structure this async JavaScript assignment.
// I understand that this file demonstrates callbacks, Promises, async/await, and error handling.

// ===============================
// Original callback-based functions
// ===============================

// 1. Simulates reading a file
function readFile(filename, callback) {
  setTimeout(() => {
    if (filename === "missing.txt") {
      callback(new Error("File not found"), null);
    } else {
      callback(null, `Contents of ${filename}`);
    }
  }, 500);
}

// 2. Simulates fetching a user
function getUser(userId, callback) {
  setTimeout(() => {
    if (userId <= 0) {
      callback(new Error("Invalid user ID"), null);
    } else {
      callback(null, { id: userId, name: "Amina", email: "amina@example.com" });
    }
  }, 300);
}

// 3. Simulates saving to database
function saveToDb(data, callback) {
  setTimeout(() => {
    if (!data.name) {
      callback(new Error("Name is required"), null);
    } else {
      callback(null, {
        ...data,
        id: Math.floor(Math.random() * 1000),
        saved: true
      });
    }
  }, 400);
}

// ===============================
// Promise-based versions
// ===============================

function readFilePromise(filename) {
  return new Promise((resolve, reject) => {
    readFile(filename, (error, data) => {
      if (error) {
        reject(error);
      } else {
        resolve(data);
      }
    });
  });
}

function getUserPromise(userId) {
  return new Promise((resolve, reject) => {
    getUser(userId, (error, user) => {
      if (error) {
        reject(error);
      } else {
        resolve(user);
      }
    });
  });
}

function saveToDbPromise(data) {
  return new Promise((resolve, reject) => {
    saveToDb(data, (error, savedData) => {
      if (error) {
        reject(error);
      } else {
        resolve(savedData);
      }
    });
  });
}

// ===============================
// Async/await wrappers
// ===============================

async function readFileAsync(filename) {
  return await readFilePromise(filename);
}

async function getUserAsync(userId) {
  return await getUserPromise(userId);
}

async function saveToDbAsync(data) {
  return await saveToDbPromise(data);
}

// ===============================
// Tests
// ===============================

function testReadFileCallback() {
  return new Promise((resolve) => {
    readFile("data.txt", (error, data) => {
      if (error) {
        console.log("Callback Error:", error.message);
      } else {
        console.log("Callback:", data);
      }
      resolve();
    });
  });
}

function testGetUserCallback() {
  return new Promise((resolve) => {
    getUser(1, (error, user) => {
      if (error) {
        console.log("Callback Error:", error.message);
      } else {
        console.log("Callback:", user);
      }
      resolve();
    });
  });
}

function testSaveToDbCallback() {
  return new Promise((resolve) => {
    saveToDb({ name: "Amina", role: "Developer" }, (error, savedData) => {
      if (error) {
        console.log("Callback Error:", error.message);
      } else {
        console.log("Callback:", savedData);
      }
      resolve();
    });
  });
}

async function testReadFile() {
  console.log("=== readFile ===");

  await testReadFileCallback();

  try {
    const promiseResult = await readFilePromise("data.txt");
    console.log("Promise:", promiseResult);
  } catch (error) {
    console.log("Promise Error:", error.message);
  }

  try {
    const asyncResult = await readFileAsync("data.txt");
    console.log("Async/Await:", asyncResult);
  } catch (error) {
    console.log("Async/Await Error:", error.message);
  }

  try {
    await readFileAsync("missing.txt");
  } catch (error) {
    console.log("Error handling:", error.message);
  }
}

async function testGetUser() {
  console.log("\n=== getUser ===");

  await testGetUserCallback();

  try {
    const promiseResult = await getUserPromise(1);
    console.log("Promise:", promiseResult);
  } catch (error) {
    console.log("Promise Error:", error.message);
  }

  try {
    const asyncResult = await getUserAsync(1);
    console.log("Async/Await:", asyncResult);
  } catch (error) {
    console.log("Async/Await Error:", error.message);
  }

  try {
    await getUserAsync(0);
  } catch (error) {
    console.log("Error handling:", error.message);
  }
}

async function testSaveToDb() {
  console.log("\n=== saveToDb ===");

  await testSaveToDbCallback();

  try {
    const promiseResult = await saveToDbPromise({ name: "Brian", role: "Designer" });
    console.log("Promise:", promiseResult);
  } catch (error) {
    console.log("Promise Error:", error.message);
  }

  try {
    const asyncResult = await saveToDbAsync({ name: "Lilian", role: "Engineer" });
    console.log("Async/Await:", asyncResult);
  } catch (error) {
    console.log("Async/Await Error:", error.message);
  }

  try {
    await saveToDbAsync({ role: "Missing name example" });
  } catch (error) {
    console.log("Error handling:", error.message);
  }
}

async function runAllTests() {
  await testReadFile();
  await testGetUser();
  await testSaveToDb();
}

runAllTests();
