🌤️ Weather App

Aplicação Angular focada no consumo de uma API REST externa, aplicando boas práticas de integração, tipagem e tratamento de estados assíncronos.
## 🎯 Foco do projeto

Este projeto foi construído com ênfase em **consumo de API**, cobrindo o ciclo completo de uma requisição HTTP no front-end:

- Configuração de serviço dedicado à comunicação com a API.
- Requisições HTTP via `HttpClient` do Angular
- Tipagem forte da resposta da API com interfaces TypeScript
- Tratamento de estados assíncronos: carregando, sucesso e erro
- Formatação/transformação dos dados recebidos.

## 🚀 Funcionalidades

- 🔍 Busca de clima por nome da cidade
- 🌡️ Temperatura atual, mínima e máxima
- 💧 Umidade do ar
- 🌬️ Velocidade do vento
- 🌅 Horário do nascer e pôr do sol (convertido de timestamp Unix)
- ⏳ Estado de carregamento durante a requisição
- ⚠️ Tratamento de erro (ex: cidade não encontrada)

## 🛠️ Tecnologias utilizadas

- Angular v19
- TypeScript
- RxJS (`Observable`)
- `HttpClient` para consumo de API REST
- CSS puro para estilização
