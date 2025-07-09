import { TwitterApi } from 'twitter-api-v2';
import 'dotenv/config'
//setting a manual userClient which is for now working with my urls
export const client = new TwitterApi({
    appKey: process.env.twitter_api_key,
    appSecret: process.env.twitter_api_key_secret,
    accessToken: process.env.access_token,
    accessSecret: process.env.access_token_secret
});
export const fetchTweets = async function fetchTweets() {
    try {
        const user = await client.currentUserV2();
        const name = user.data.username;
        const id = user.data.id;
        let pTweet = [];
        const pastTweets = await client.v2.userTimeline(id, { exclude: ['replies', 'retweets'], max_results: 1 });
        for await (const tweet of pastTweets) {
            console.log(tweet.text);
            pTweet.push(tweet.text);
        }
        return {
            ok: true,
            id: id,
            tweetCollections: pTweet,
            message: "the tweet has been fetched successfully"
        }

    } catch (error) {
        console.log(error);
        return {
            ok: false,
            error: error,
            message: "some errror has occuered while posting tweet"
        };
    }
}
export const writeTweets = async function (text) {
    try {
        const { data: createdTweet } = await client.v2.tweet(text);
        const createdTweetId = createdTweet.id;
        const createdTweetText = createdTweet.text;
        return {
            id: createdTweetId,
            text: createdTweetText,
            message: "the tweet has been posted successfully"
        };
    } catch (error) {
        console.log(error);
        return {
            ok: false,
            error: error,
            message: "some errror has occuered while posting tweet"
        }
    }
}
