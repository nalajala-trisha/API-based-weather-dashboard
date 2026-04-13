export const blogPosts = Array.from({ length: 20 }, (_, i) => {
  const techniques = [
    "Keyword Clustering", 
    "Semantic HTML5", 
    "JSON-LD Structured Data", 
    "Image Alt-Text Optimization", 
    "Fast Page Load (LCP)"
  ];
  const topics = ["REST API", "JSON", "Weather Data", "Web Security", "React Hooks"];
  
  return {
    id: i + 1,
    title: `${topics[i % 5]} Mastery: Lesson ${i + 1}`,
    slug: `api-tutorial-${i + 1}`,
    technique: techniques[i % 5],
    content: `This unique tutorial explores ${topics[i % 5]} integration. To rank this page on Google, we applied ${techniques[i % 5]} techniques, making it highly discoverable for developers.`
  };
});