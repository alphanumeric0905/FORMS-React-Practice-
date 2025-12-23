import { useState } from 'react'
import './Comment.css'
import Commentform from './Commentform'
export default function Comment(){
    let [comment,setComment]=useState([{
        username:"alpha",
        comment:"very bad",
        rating:0
    }])

    function addComment(comment){
        setComment((currData)=>{
            return [...currData,comment]
        })
    }



    return(
        <>
            <h3>ALL COMMENTS</h3>
            <div className="all">
                
                {comment.map((comment,idx)=>(
                <div className="show" key={idx}>
                    @{comment.username}
                    <br></br><br></br>
                    {comment.comment}
                    <br></br><br></br>
                    {comment.rating}
                </div>
            ))}
            </div>
            <Commentform addComment={addComment}/>
        </>
    )
}