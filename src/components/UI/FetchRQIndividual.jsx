import { useQuery } from "@tanstack/react-query"
import { fetchIndividual } from "../../API/api"
import { NavLink, useParams } from "react-router-dom"

export const FetchRQIndividual = () => {

    const {id} = useParams();
    
    const { data, isPending, isError, error } = useQuery({
        queryKey: ["posts", id],
        queryFn: () => fetchIndividual(id),
    })

    console.log(data);
    
    
    if(isPending) return <h1>Loading...</h1>

    if(isError) return <h1>something went wrong</h1>

    return (
        <div>
            <ul className="section-accordion">
                <li>
                    <p>ID : {data.id}</p>
                    <p>Title : {data.title}</p>
                    <p>Body : {data.body}</p>
                    <p>Views : {data.views}</p>
                </li>
            </ul>
            <NavLink to="/rq">
                <button>Go Back</button>
            </NavLink>
        </div>
    )

}