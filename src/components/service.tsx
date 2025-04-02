import axios from "axios";

export const getData = async () => {
  console.log("function called");
  const url = "https://fakestoreapi.com/products";
  const response = await axios.get(url);
  console.log(response.data);

  return response.data;
};
