import api from "./axios";

export const getbooks = async (page = 1) => {
  const res = await api.get(`/books/getbooks?page=${page}`);
  return res.data;
};

export const getBookById = async (id) => {
  const res = await api.get(`/books/${id}`);
  return res.data;
};

export const createbook = async (postData, token) => {
  const res = await api.post("/books/createbook", postData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
export const deleteBook = async (id, token) => {
  const res = await api.delete(`/books/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
export const getMyBooks = async (token) => {
  const res = await api.get("/books/getbooks", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.posts;
};
export const updateBook = async (id, postData, token) => {
  const res = await api.put(`/books/${id}`, postData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};