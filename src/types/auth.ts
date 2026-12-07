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
 * File			: auth.ts
 * Notes		:
 * History		: [NO][Programmer][Description]
 *				: [20261027185600][pluto#plutozone.com][CREATE: Initial Release]
*/
export interface Member {
	seqMbr: number;
	email: string;
	nmNick: string;
}

export interface LoginRequest {
	email: string;
	password: string;
}

export interface SignupRequest {
	email: string;
	password: string;
	nmNick: string;
}

export interface LoginResponse {
	accessToken: string;
	member: Member;
	tokenType: string;
}

export interface AuthContextValue {
	member: Member | null;
	accessToken: string | null;
	isAuthenticated: boolean;
	login: (
		email: string,
		password: string
	) => Promise<void>;
	signup: (
		email: string,
		password: string,
		nmNick: string
	) => Promise<void>;
	logout: () => void;
}

export interface JwtPayload {
	sub: string;
	seqMbr: number;
	nmNick: string;
}