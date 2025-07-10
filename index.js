import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import express from 'express';
const app = express();
app.use(express.json());
const transport = new StdioClientTransport({
    command: "node",
    args: ["mcpserver.js"],
    stdio: "pipe", // optional, remove if issues occur
});

const client = new Client({
    name: "mcp-client",
    version: "1.0.0",
});
await client.connect(transport);
console.log("✅ Connected to MCP server");
app.post('/', async (req, res) => {
    const { name } = req.body;
    try {
        const resources = await client.readResource({ uri: `fetchtweets://${name}` });
        console.log(resources);
        return res.status(200).json({ message: `tweet of user ${name} has been fetched`, tweets: resources.contents[0].text });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: error })
    }

})

app.post('/', async (req, res) => {
    try {

        const write = await client.callTool(
            {
                name: "postTweets",
                arguments: {
                    text: 'hello MCP server fffsss'
                }
            }

        )
        console.log(write);
        return res.status(200).json({ tweets: resources.contents[0].text });
    } catch (error) {
        return res.status(500).json({ error: error })
    }


})


app.listen(3000, () => { console.log('server is listneing on port 3000') });