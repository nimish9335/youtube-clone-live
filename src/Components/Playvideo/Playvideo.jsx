import React from 'react'
import './Playvideo.css'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png' 
import value_converter, { API_KEY} from '../../data'  
import moment from 'moment'
import { useParams } from "react-router-dom";


const Playvideo = ({}) =>{ 

    const {videoId}= useParams();

    const [apiData, setApiData] = React.useState(null);
    const [channelData, setChannelData] = React.useState(null);
    const [commentData, setCommentData] = React.useState([]);

    const fetchVideoData = async() => {
        // Fetching videos data
        const videoDetails_url =`https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
        await fetch(videoDetails_url).then((response) => response.json()).then((data) => setApiData(data.items[0]));
    }

    const fetchOtherData = async() => {
        // Fetching channel data
        const channelData_url =`https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
        await fetch(channelData_url).then((response) => response.json()).then((data) => setChannelData(data.items[0]));

        // Fetching comments data 
        const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&order=time&videoId=${videoId}&key=${API_KEY}`;
        await fetch(comment_url).then((response) => response.json()).then((data) => setCommentData(data.items));
    }

    React.useEffect(() => {
        fetchVideoData();
    }, [videoId]);

    React.useEffect(() => {
        fetchOtherData();
    }, [apiData]);

  return (
    <div>
        <div className="play-video">
            {/*<video src={video1} controls autoPlay muted></video>*/}
            <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <h3>{apiData?apiData.snippet.title:"Title Here"}</h3>
            <div className="play-video-info">
                <p>{apiData?value_converter(apiData.statistics.viewCount):"16K"} Views &bull; {apiData ? moment(apiData.snippet.publishedAt).fromNow() : "2 days ago"}</p>
                <div>
                    <span><img src={like} alt="like" />{apiData ? value_converter(apiData.statistics.likeCount) : "125"}</span>
                    <span><img src={dislike} alt="dislike" />{apiData ? value_converter(apiData.statistics.dislikeCount) : "3"}</span>
                    <span><img src={share} alt="share" />{apiData ? value_converter(apiData.statistics.shareCount) : "10"}</span>
                    <span><img src={save} alt="save" />{apiData ? value_converter(apiData.statistics.saveCount) : "5"}</span>
                </div>
            </div>
            <hr />
            <div className="publisher">
                <img src={channelData ? channelData.snippet.thumbnails.default.url : ""} alt="" />
                <div>
                    <p>{apiData ? apiData.snippet.channelTitle : ""}</p>
                    <span>{channelData ? value_converter(channelData.statistics.subscriberCount) : "1M"} Subscribers</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="video-discription">
                <p>{apiData ? apiData.snippet.description.slice(0,250) : "Description here"}</p>
                <hr />
                <h4>{apiData ? value_converter(apiData.statistics.commentCount) : "130"} Comments</h4>
                {/* Comments Section */}
                {commentData.map((item,index) => {

                    return(
                        <div key={index} className="comment">
                        <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                        <div>
                            <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span></h3>
                            <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                            <div className='comment-action'>
                                <img src={like} alt="like" />
                                <span>{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                <img src={dislike} alt="dislike" />
                                <span>{value_converter(item.snippet.topLevelComment.snippet.dislikeCount)}</span>
                            </div>
                        </div>
                    </div>
                    )
                })}
            </div>
        </div>
    </div>
  )
}

export default Playvideo