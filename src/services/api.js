const API_URL = "http://localhost:1337/api";

export async function getPortfolio() {
  try {
    const response = await fetch(
      `${API_URL}/portfolio-items?populate=*`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch portfolio data");
    }

    const result = await response.json();

    return result.data.map((item) => {
      const data = item.attributes || item;

      const imageData =
        data.image?.data?.attributes || data.image;

      return {
        id: item.id,
        title: data.title,
        text: data.text,
        category: data.category,
        image: imageData?.url
          ? `http://localhost:1337${imageData.url}`
          : ""
      };
    });

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}