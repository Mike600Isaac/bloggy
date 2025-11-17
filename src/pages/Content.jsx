import {useState,useEffect} from 'react'
import { Loader } from './Loader';

// export default function Content(props){
export default function Content(props){

  // const Content = () => {
    // fetch request
    //https://jsonplaceolder.typicode.com/posts
    // Anytime we want to sell a get request we are to use useEffect

    // steps are:
    // send a request to an api to get posts data, showing loader, show error 

    // send a request to an api to get posts data
    const [posts, setPosts] = useState([]);

    // show loader
    const [loading, setLoading] = useState(true);

    // show error message
    const [error, setError] = useState(false)

    useEffect(function(){
      sendRequestToApi();
    }, [])

    function sendRequestToApi() {
      var url = 'https://jsonplaceholder.typicode.com/posts';
      fetch(url)
      .then(function(resp){
        // console.log(resp);
        return resp.json();
        
      })
      .then(function(data){
        setPosts(data);
        // console.log(data);
        setLoading(false);
        setError(false);
        
      })
    .catch(function(error){
      // console.log(error)
      setPosts([]);
      setLoading(false);
      setError(true);
    })

  }
    return(
        <>
  {/* Main Content*/}
  <div className="container px-4 px-lg-2">
    <div className="row gx-4 gx-lg-5 justify-content-center">
      <div className="col-md-10 col-lg-8 col-xl-7">

        {
          loading && <Loader />
        }

        {
          !loading && posts.length > 0 && posts.map(function(post){
            return(
              <div key={post.id}>
                  {/* Post preview*/}
                  <div className="post-preview">
                    <a href="post.html">
                      <h2 className="post-title">
                          {/* <p>{props.post}</p> */}
                          {/* <p>{post}</p> 
                          <p>{age}</p> */}
                        {/* Man must explore, and this is exploration at its greatest */}
                        {post.title}
                      </h2>
                      <h3 className="post-subtitle">
                        {/* Problems look mighty small from 150 miles up */}
                        {post.body}
                      </h3>
                    </a>
                    <p className="post-meta">
                      Posted by
                      <a href="#!"> User {post.id}</a>
                       on September 24, 2023
                    </p>
                  </div>
                
                  <hr className="my-4" />
              </div>
            )
          })
        }


      
 

        {/* Pager*/}
        <div className="d-flex justify-content-end mb-4">
          <a className="btn btn-danger text-uppercase" href="#!">
            Older Posts →
          </a>
        </div>
      </div>
    </div>
  </div>
</>

    )
}