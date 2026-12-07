const BASE_URL = import.meta.env.VITE_API_URL;

export async function getPortfolio() {
  try {
    const response = await fetch(
      `${BASE_URL}/api/portfolio-items?populate=*`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch portfolio data: ${response.status}`);
    }

    const result = await response.json();

    return result.data.map((item) => {
      const data = item.attributes || item;

      const imageData =
        data.image?.data?.attributes || data.image;

      const url = imageData?.url;

      return {
        id: item.id,
        title: data.title,
        text: data.text,
        category: data.category,
        image: url
          ? url.startsWith("http") ? url : `${BASE_URL}${url}`
          : ""
      };
    });

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}