import {INVALID_REQUEST_ERROR_PREFIX, AUTHENTICATION_ERROR_PREFIX} from '../utils/serviceConstants';
import {DirectConnection} from '../../types/directConnection';
import {DEEP_COPY} from '../../utils/consts/messageConstants';
import {ChatCompletionsIO} from '../utils/chatCompletionsIO';
import {VoightChat} from '../../types/voight';
import {APIKey} from '../../types/APIKey';
import {DeepChat} from '../../deepChat';
import {
  CHAT_COMPLETIONS_BUILD_HEADERS,
  CHAT_COMPLETIONS_BUILD_KEY_VERIFICATION_DETAILS,
} from '../utils/chatCompletionsUtils';

// https://docs.voight.xyz/gateway/quickstart
export class VoightIO extends ChatCompletionsIO {
  override insertKeyPlaceholderText = this.genereteAPIKeyName('Voight');
  override keyHelpUrl = 'https://dashboard.voight.xyz/keys';
  url = 'https://gateway.voight.xyz/v1/chat/completions';
  permittedErrorPrefixes = [INVALID_REQUEST_ERROR_PREFIX, AUTHENTICATION_ERROR_PREFIX];

  constructor(deepChat: DeepChat) {
    const config = (DEEP_COPY(deepChat.directConnection) as DirectConnection).voight;
    // The model list is public, /v1/key is the endpoint that rejects a wrong key
    const keyVerificationDetails = CHAT_COMPLETIONS_BUILD_KEY_VERIFICATION_DETAILS('https://gateway.voight.xyz/v1/key');
    const functionHandler = (deepChat.directConnection?.voight as VoightChat)?.function_handler;
    super(deepChat, keyVerificationDetails, CHAT_COMPLETIONS_BUILD_HEADERS, config as APIKey, config, functionHandler);
    this.rawBody.model ??= 'qwen/qwen4-35b-a3b';
  }
}
