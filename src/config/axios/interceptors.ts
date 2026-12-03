import { AxiosError, AxiosResponse } from 'axios';

import { ResponseMessage } from '@/interfaces';

const DEFAULT_ERROR_MESSAGE =
  'Aconteceu um erro inesperado, por favor tente novamente!';

/**
 * Rotas que não devem disparar o fluxo de logout em 401/403.
 */
const IGNORED_PATHS: string[] = [];

type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | undefined;

/**
 * Registra a ação executada quando a API responde 401/403
 * (ex.: limpar o token salvo e redirecionar para o login).
 */
export const setUnauthorizedHandler = (handler?: UnauthorizedHandler) => {
  unauthorizedHandler = handler;
};

export const handleSuccessResponse = async (
  response: AxiosResponse,
): Promise<AxiosResponse> => {
  const { data } = response;

  if (data?.errors) {
    const message = data.errors[0] || DEFAULT_ERROR_MESSAGE;

    throw new Error(message);
  }

  return response;
};

export const handleErrorResponse = async (
  error: AxiosError,
): Promise<AxiosResponse> => {
  if (error.response) {
    const data = error.response.data as ResponseMessage | undefined;
    const status = error.response.status;
    const isIgnoredPath = IGNORED_PATHS.includes(error.config?.url as string);

    error.message = data?.message || 'Erro na solicitação!';

    switch (status) {
      case 401:
      case 403:
        if (!isIgnoredPath) unauthorizedHandler?.();
        break;
      default:
        break;
    }
  }

  if (error.code === 'ERR_NETWORK') {
    error.message = 'Erro de conexão.';
  }

  return Promise.reject(error);
};
