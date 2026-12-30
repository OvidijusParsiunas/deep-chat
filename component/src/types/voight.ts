import {ChatCompletionsChat} from './chatCompletions';

// https://docs.voight.xyz/gateway/quickstart
export type VoightChat = ChatCompletionsChat;

export type Voight = true | VoightChat;
