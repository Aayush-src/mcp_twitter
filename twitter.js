import { TwitterApi } from 'twitter-api-v2';
import 'dotenv/config'
import { string } from 'zod/v4';
//setting a manual userClient which is for now working with my urls
export const client = new TwitterApi({
    appKey: process.env.twitter_api_key,
    appSecret: process.env.twitter_api_key_secret,
    accessToken: process.env.access_token,
    accessSecret: process.env.access_token_secret
});
export const fetchTweets = async function fetchTweets() {
    try {
        const user = { data: {} };
        const name = user.data.username || 123;
        const id = user.data.id || 123;
        console.log(name, id);
        let pTweet = ["this is my cahced tweet", "this is another "];
        let pastTweets;
        if (pTweet.length == 0) {
            pastTweets = await client.v2.userTimeline(id, { exclude: ['replies', 'retweets'], max_results: 5 });
            for await (const tweet of pastTweets) {
                console.log(tweet.text);
                pTweet.push(tweet.text);
            }
        }
        console.log(pTweet);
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
        if (typeof text != "string") {
            throw new Error("invalid tweet text the text must be a non empty string");
        }
        const { data: createdTweet } = await client.v2.tweet(text);
        const createdTweetId = createdTweet.id;
        const createdTweetText = createdTweet.text;
        console.log('the tweet has been created');
        return {
            ok: true,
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
};
