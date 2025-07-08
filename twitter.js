import { TwitterApi } from 'twitter-api-v2';
import 'dotenv/config'
//setting a manual userClient which is for now working with my urls
const client = new TwitterApi({
    appKey: process.env.twitter_api_key,
    appSecret: process.env.twitter_api_key_secret,
    accessToken: process.env.access_token,
    accessSecret: process.env.access_token_secret
});
async function fetchTweets() {
    try {
        const user = await client.currentUserV2();
        const name = user.data.username;
        const id = user.data.id;
        const pastTweets = await client.v2.userTimeline(id, { exclude: ['replies', 'retweets'], max_results: 1 });
        for await (const tweet of pastTweets) {
            console.log(tweet.text);
        }

    } catch (error) {
        console.log(error);
    }
}
async function writeTweets() {
    try {
        const { data: createdTweet } = await client.v2.tweet('twitter sdk scheduled post');
        const createdTweetId = createdTweet.id;
        const createdTweetText = createdTweet.text;

    } catch (error) {
        console.log(error);
    }
}
writeTweets();

