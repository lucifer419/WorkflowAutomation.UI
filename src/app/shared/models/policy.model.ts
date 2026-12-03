// GET api/Policy/search ka item (PolicyDocument)
export interface PolicyDocument {
    id : number;
    title : string;
    fileName : string;
    pageCount : number;
    chunkCount : number;
    uploadedByName? : string | null;
    uploadedAt : string;
    indexedAt? : string | null;
}

// answer ke neeche dikhne wala source (PDF ka page)
export interface PolicySource {
    documentId : number;
    title : string;
    page : number;
}

// GET api/Policy/chats ka item (sidebar history)
export interface PolicyChat {
    id : number;
    title : string;
    createdAt : string;
    updatedAt : string;
}

// GET api/Policy/chats/{chatId} ka message
export interface PolicyChatMessage {
    id? : number;
    role : 'user' | 'assistant';
    content : string;
    sources : PolicySource[];
    createdAt? : string;
}

// POST api/Policy/ask body (naye chat ke liye chatId null)
export interface AskRequest {
    chatId : number | null;
    question : string;
}

export interface AskResponse {
    chatId : number;
    answer : string;
    sources : PolicySource[];
}
