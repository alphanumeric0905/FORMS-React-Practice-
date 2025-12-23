// import { useState } from "react";

// export default function Commentform({addComment}){
//     let[formData,setFormData]=useState({
//         username:"",
//         comment:"",
//         rating:0,
//     })

//     function handleInput(event){
//         setFormData((currData)=>{
//             return {...currData,[event.target.name]:event.target.value};
//         });
//     };

//     function handleSubmit(event){
//         addComment(formData)
//         event.preventDefault()
//         setFormData({
//         username:"",
//         comment:"",
//         rating:0,})
//         // console.log(formData);
//     }

//     return(

//     <>
//         <hr></hr>
//         <h3>Leave a comment</h3>
//         <div className="commentform">
//             <form>
//                 <label htmlFor="username">Username:</label>
//                 &nbsp;
//                 <input placeholder="enter username" id="username" name="username" value={formData.username} onChange={handleInput}></input>
//                 <br></br><br></br>
//                 <label htmlFor="comment">Your comment:</label>
//                 &nbsp;
//                 <input placeholder="please comment " id="comment" name="comment" value={formData.comment} onChange={handleInput}></input>
//                 <br></br><br></br>
//                 <label htmlFor="rating">Rating:</label>
//                 &nbsp;
//                 <input type="number"  id="rating" name="rating" value={formData.rating} onChange={handleInput} min={1} max={5}></input>
//                 <br></br><br></br>
//                 <button onClick={handleSubmit}>Add Comment</button>
//             </form>
//         </div>
//     </>
//     )
// }



import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function CommentForm({ addComment }) {
  // ✅ Validation schema using Yup
  const validationSchema = Yup.object({
    username: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .required("Username is required"),
    comment: Yup.string()
      .min(5, "Comment must be at least 5 characters")
      .required("Comment is required"),
    rating: Yup.number()
      .min(1, "Rating must be between 1 and 5")
      .max(5, "Rating must be between 1 and 5")
      .required("Rating is required"),
  });

  // ✅ Initial form values
  const initialValues = {
    username: "",
    comment: "",
    rating: "",
  };

  // ✅ Submit handler
  function handleSubmit(values, { resetForm }) {
    addComment(values);
    resetForm();
  }

  return (
    <>
      <hr />
      <h3>Leave a Comment</h3>

      <div className="commentform">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form>
            {/* Username Field */}
            <label htmlFor="username">Username:</label>&nbsp;
            <Field
              name="username"
              id="username"
              placeholder="Enter username"
            />
            <ErrorMessage
              name="username"
              component="div"
              className="error"
            />

            <br /><br />

            {/* Comment Field */}
            <label htmlFor="comment">Your Comment:</label>&nbsp;
            <Field
              name="comment"
              id="comment"
              placeholder="Please comment"
            />
            <ErrorMessage
              name="comment"
              component="div"
              className="error"
            />

            <br /><br />

            {/* Rating Field */}
            <label htmlFor="rating">Rating:</label>&nbsp;
            <Field
              type="number"
              name="rating"
              id="rating"
              min="1"
              max="5"
            />
            <ErrorMessage
              name="rating"
              component="div"
              className="error"
            />

            <br /><br />

            {/* Submit Button */}
            <button type="submit">Add Comment</button>
          </Form>
        </Formik>
      </div>
    </>
  );
}
