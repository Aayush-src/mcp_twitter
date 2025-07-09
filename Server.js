import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { client, fetchTweets, writeTweets } from "./twitter";

const server = new McpServer({
    name: "twitter-server",
    version: "1.0.0"
});
server.registerTool("fetchTool", {
    title: "fetchTweets",
    description: "feches tweet provided username or userId",
},
    async () => {
        const response = await fetchTweets();
        if (response.ok) {
            return {
                message: response.message,
                content: [{
                    type: "json",
                    data: response.tweetCollections,

                }]
            };
        }
        return {
            content: [{
                type: "text",
                error: response.error || "some unknow error has occured",
            }]
        };
    }
)
server.registerTool(
    "postTool", {
    title: "postTweets",
    description: "posts the tweets provided by llms",
    inputSchema: z.object({ tweet: z.string() }),
},
    async ({ tweet }) => {
        const response = await writeTweets(tweet);
        if (response.error) {
            return {
                message: response.message,
                content: [{
                    type: "text",
                    text: response.error || 'unknown error ',

                }]
            };
        }
        else {
            return {
                message: response.message,
                content: [{
                    type: "text",
                    text: response.text,

                }]
            };
        }
    }
);
