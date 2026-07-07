# 🚍 RotaBus Recife

Aplicativo mobile desenvolvido em React Native com Expo como atividade prática da disciplina de Desenvolvimento Mobile.

O objetivo do aplicativo é consumir dados públicos do Portal de Dados Abertos da Cidade do Recife, permitindo ao usuário consultar corredores de ônibus, visualizar informações relevantes e utilizar sua localização para facilitar a navegação.

## Objetivo

Este projeto foi desenvolvido para demonstrar:

- Desenvolvimento de aplicações em React Native;
- Consumo de API pública do Dados Recife;
- Navegação entre telas;
- Utilização da localização do usuário;
- Comunicação com um backend próprio;
- Integração com o Google Maps.

## Justificativa da API

Foi utilizada a API de *Corredores de Ônibus* do Portal de Dados Abertos da Cidade do Recife.

A escolha foi feita por disponibilizar informações úteis para usuários do transporte público, permitindo localizar corredores de ônibus e visualizar sua posição em relação à localização do usuário.

## Tecnologias utilizadas

- React Native
- Expo
- JavaScript
- Axios
- React Navigation
- Expo Location
- Expo Linking
- Geolib

## Funcionalidades

- Consulta dos corredores de ônibus do Recife;
- Consumo da API Dados Recife;
- Exibição das informações em tela;
- Obtenção da localização atual do usuário;
- Cálculo de distância utilizando Geolib;
- Histórico das consultas;
- Abertura da localização diretamente no Google Maps;
- Comunicação com API própria para salvar e consultar o histórico.

## Estrutura do projeto


src/
│
├── assets/
├── components/
├── screens/
├── services/
└── App.js


## Como executar

### Clone o projeto

bash
git clone https://github.com/maricmoutinho/RotaBus-Recife-Frontend


### Entre na pasta

bash
cd RotaBus-Recife-Frontend


### Instale as dependências

bash
npm install


### Execute

bash
npx expo start


Depois basta abrir o aplicativo Expo Go e escanear o QR Code.

## Requisitos

- Node.js
- npm
- Expo CLI
- Expo Go

## Autor

Maria Clara Moutinho
