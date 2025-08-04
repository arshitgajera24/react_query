import { useInfiniteQuery } from "@tanstack/react-query"
import { fetchUsers } from "../API/api"
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import "../App.css";

export const InfiniteScroll = () => {
    const {data, hasNextPage, fetchNextPage, status, isFetchingNextPage} = useInfiniteQuery({
        queryKey: ["users"],
        queryFn: fetchUsers,
        getNextPageParam: (lastPage, allPages) => {
            console.log(allPages);
            return lastPage.length === 10 ? allPages.length + 1 : undefined;
        }
    })

    // const handleScroll = () => {
    //     const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;

    //     if(bottom && hasNextPage)
    //     {
    //         fetchNextPage();
    //     }
    // }

    const {ref, inView} = useInView({
        threshold: 1,
    });

    
    if(status === "loading") return <span className="loader"></span>
    if(status === "error") return <h1>something went wrong</h1>

    useEffect(() => {
        if(inView && hasNextPage)
        {
            fetchNextPage();
        }
    }, [inView, hasNextPage, fetchNextPage]);

    return (
        <div>
            <h1>Infinite Scrolling with React-Query</h1>
            {
                data?.pages?.map((page, index) => {                   
                    return <ul key={index}>
                        {
                            page.map((user) => {       
                                return <li key={user.id} style={{ padding: "10px", border: "1px solid #ccc" }}>
                                    <p>{user.login}</p>                                    
                                    <img src={user.avatar_url} alt={user.login} width={100} height={100}/>
                                </li>
                            })
                        }
                    </ul>
                })
            }
            <div ref={ref} style={{padding: "20px", textAlign: "center", color: "white", fontSize: "30px"}}>
                {isFetchingNextPage ? <span className="loader"></span> : hasNextPage ? "Scroll Down to Load More" : "No More Users"}
            </div>
        </div>
    )
}