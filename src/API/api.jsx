import axios from "axios";

const api = axios.create({
    baseURL: "https://dummyjson.com",
});

export const fetchPost = async (pageNo) => {
    const skipValue = pageNo === 0 ? pageNo : (pageNo - 1) * 3;
    const res = await api.get(`/posts?limit=3&skip=${skipValue}`);
    return res.status === 200 ? res.data : [];
}

export const fetchIndividual = async (id) => {
    try {
        const res = await api.get(`/posts/${id}`);
        return res.status === 200 ? res.data : [];
    } catch (error) {
        console.log(error);
    }
}

export const deletePost = (id) => {
    return api.delete(`/posts/${id}`);
}

export const updatePost = (id) => {
    return api.patch(`/posts/${id}`, {title: "Ye to Badla Badla Hua hai"});
}

export const fetchUsers = async ({pageParam = 1}) => {
    try {
        const res = await axios.get(`https://api.github.com/users?per_page=10&page=${pageParam}`);
        return res.data;
    } catch (error) {
        console.log(error);
    }
}