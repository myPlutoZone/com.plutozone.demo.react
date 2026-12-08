/**
 * YOU ARE STRICTLY PROHIBITED TO COPY, DISCLOSE, DISTRIBUTE, MODIFY OR USE THIS PROGRAM IN PART OR AS A WHOLE WITHOUT THE PRIOR WRITTEN CONSENT OF PLUTOZONE.COM.
 * PLUTOZONE.COM OWNS THE INTELLECTUAL PROPERTY RIGHTS IN AND TO THIS PROGRAM.
 * COPYRIGHT (C) 2026 PLUTOZONE.COM ALL RIGHTS RESERVED.
 *
 * plutozone.com의 사전 서면 동의 없이 본 문서의 전부 또는 일부를 복사, 공개, 배포, 수정하거나 사용하는 행위는 엄격히 금지됩니다.
 * 본 문서에 대한 지적재산권은 plutozone.com이 보유하고 있습니다.
 * Copyright (C) 2026 plutozone.com All Rights Reserved.
 *
 *
 * Program		: com.plutozone.demo.react
 * Description	:
 * Environment	: react 19.2.8 or more
 * File			: board.ts
 * Notes		:
 * History		: [NO][Programmer][Description]
 *				: [20261027185600][pluto#plutozone.com][CREATE: Initial Release]
*/
import { api } from "./client";
import type { PageResponse, Post, PostRequest } from "../types/board";

export async function getPosts(page = 0, size = 10): Promise<PageResponse<Post>> {
	const response = await api.get<PageResponse<Post>>(
		"/v1/posts",
		// "/v1/posts/list.jsp",
		{params: {page, size}}
	);
	return response.data;
}

export async function getPost(seqPost: number): Promise<Post> {
	const response = await api.get<Post>(
		`/v1/posts/${seqPost}`
	);
	return response.data;
}

export async function createPost(request: PostRequest): Promise<Post> {
	const response = await api.post<Post>(
		"/v1/posts",
		request
	);
	return response.data;
}

export async function updatePost(seqPost: number, request: PostRequest): Promise<Post> {
	const response = await api.put<Post>(
		`/v1/posts/${seqPost}`,
		request
	);
	return response.data;
}

export async function deletePost(seqPost: number): Promise<void> {
	await api.delete(`/v1/posts/${seqPost}`);
}