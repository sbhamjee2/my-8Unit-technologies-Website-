// Mock data for 8unit Technologies website

export const mockServices = [
  {
    id: 1,
    title: "Custom Software Development",
    description: "Tailored software solutions built to match your business needs.",
    icon: "Code"
  },
  {
    id: 2,
    title: "Website Development",
    description: "Modern, responsive, and high-performance websites.",
    icon: "Globe"
  },
  {
    id: 3,
    title: "Business Automation Systems",
    description: "Smart systems that streamline operations and reduce manual work.",
    icon: "Zap"
  },
  {
    id: 4,
    title: "IT Consulting",
    description: "Strategic guidance to help businesses choose and implement the right technology.",
    icon: "Lightbulb"
  }
];

export const mockContactSubmission = async (formData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Contact form submitted:", formData);
      resolve({ success: true, message: "Message sent successfully!" });
    }, 1000);
  });
};
