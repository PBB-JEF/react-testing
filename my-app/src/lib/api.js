// Mock student data
let mockStudents = [
  { _id: '1', name: 'Alice', age: 20 },
  { _id: '2', name: 'Bob', age: 22 },
];

// Simulate network delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function fetchStudents() {
  await delay(500); // simulate loading
  return mockStudents;
}

export async function createStudent(data) {
  await delay(300);
  const newStudent = { ...data, _id: Date.now().toString() };
  mockStudents.unshift(newStudent);
  return newStudent;
}

export async function updateStudent(id, data) {
  await delay(300);
  mockStudents = mockStudents.map(s => (s._id === id ? { ...s, ...data } : s));
  return mockStudents.find(s => s._id === id);
}

export async function deleteStudent(id) {
  await delay(300);
  mockStudents = mockStudents.filter(s => s._id !== id);
}
