import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deletePost, fetchPost, updatePost } from "../API/api";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaLongArrowAltLeft, FaLongArrowAltRight } from "react-icons/fa";

export const FetchRQ = () => {

    const [pageNo, setPageNo] = useState(1);

    const queryClient = useQueryClient();

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["posts", pageNo],
        queryFn: () => fetchPost(pageNo),
        // gcTime: 1000, //1 sec   // stores data in cache for 1 sec
        // staleTime: 1000000, //1 hour    //doesn't fetch data until 1 hour 
        // refetchInterval: 1000, //1 sec   //automatically fetch data after 1 sec
        // refetchIntervalInBackground: true, //fetch data in background
        placeholderData: keepPreviousData, //until it is loading, it shows old data rather than loading state
    })

    const deleteMutation = useMutation({
        mutationFn: (id) => deletePost(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(["posts", pageNo], (curElem) => {
                const deletedElem = curElem?.posts.filter((post) => post.id !== id);
                return {...curElem,posts: deletedElem}
            })
        },
    })

    const updateMutation = useMutation({
        mutationFn: (id) => updatePost(id),
        onSuccess: (updateddata, id) => {   
            console.log(updateddata.data.title);         
            queryClient.setQueryData(["posts", pageNo], (curElem) => {
                const updatedPost = curElem?.posts.map((curPost) => {
                    return curPost.id === id ? { ...curPost, title: updateddata.data.title } : curPost;
                })
                return {...curElem,posts: updatedPost}
            })
        },
    })

    const specificData = data?.posts;
    console.log(specificData);

    if(isPending) return <span className="loader"></span>

    if(isError) return <h1>something went wrong</h1>

    return (
            <div>
                <ul className="section-accordion">
                    {
                        specificData?.map((curElem) => {
                            const {id, title, body} = curElem;
                            return (
                                <li key={id}>
                                    <NavLink to={`/rq/${id}`}>
                                        <p>{id}</p>
                                        <p>{title}</p>
                                        <p>{body}</p>
                                    </NavLink>
                                    <button onClick={() => updateMutation.mutate(id)}>Update</button>
                                    <button onClick={() => deleteMutation.mutate(id)}>Delete</button>
                                </li>
                            )
                        })
                    }
                </ul>

                <div className="pagination-section container">
                    <button onClick={() => setPageNo((prev) => prev > 1 ? prev - 1 : prev)} disabled={pageNo === 1}><FaLongArrowAltLeft /></button>
                    <h2>{pageNo}</h2>
                    <button onClick={() => setPageNo((prev) => prev + 1)}><FaLongArrowAltRight /></button>
                </div>
            </div>
    )
}