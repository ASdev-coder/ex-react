import axios from "axios";

export const GetAlboms = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/albums"
  );

  console.log(response.data);

  return response.data;
};
