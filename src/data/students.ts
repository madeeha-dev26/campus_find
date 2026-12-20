// Sample student contacts for the WhatsApp sharing workflow.
// These are demo entries — replace them with real student names and numbers.
// Phone numbers use the international format without "+" (91 = India).

export type Student = {
  id: number;
  name: string;
  branch: string;
  phone: string;
};

export const students: Student[] = [
  { id: 1, name: "Ananya Rao", branch: "CSE, 3rd year", phone: "917676416466" },
  { id: 2, name: "Karthik Gowda", branch: "ECE, 2nd year", phone: "919902523608" },
  // { id: 3, name: "Sneha Patil", branch: "ISE, 4th year", phone: "919902523608" },
  // { id: 4, name: "Rahul Hegde", branch: "ME, 1st year", phone: "919902523608" },
  // { id: 5, name: "Divya Shetty", branch: "EEE, 3rd year", phone: "917676416466" },
  // { id: 6, name: "Mohammed Irfan", branch: "Civil, 2nd year", phone: "917676416466" },
];
