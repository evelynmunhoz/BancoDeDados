### Etapas do projeto 

#### POSTGRES

![alt text](image-1.png)

# 🎧 VYBE — Festas Noturnas Paulistas

## 📌 Visão Geral do Projeto

O **VYBE** é um site desenvolvido para apresentar eventos e festas noturnas em São Paulo, permitindo que os usuários escolham seus ingressos e simulem uma compra diretamente pela página.

O projeto foi desenvolvido em HTML, Tailwind CSS e JavaScript, com uma interface moderna, cores escuras e funcionalidades interativas.

A ideia é oferecer uma experiência simples, desde a verificação de idade até a escolha dos ingressos e a finalização da compra.

## ⚙️ Como o Site Funciona

### 1. Verificação de Idade

Ao acessar o site, o usuário encontra uma tela de verificação de idade. Para liberar o acesso, é necessário informar o nome completo e a data de nascimento.

O JavaScript calcula a idade considerando o dia e o mês de nascimento. Somente pessoas com 18 anos ou mais conseguem acessar o conteúdo.

### 2. Eventos e Disponibilidade de Ingressos

O site apresenta três opções de eventos:

- **Baile SP**
- **Campinas Eletrônica**
- **Vybe Night**

Cada evento possui opções de ingressos, como Pista e Camarote.

A quantidade inicial de ingressos disponíveis é gerada aleatoriamente. Conforme as compras são realizadas, o estoque é atualizado automaticamente.

Quando restam apenas dois ingressos, o botão apresenta um aviso de poucas unidades. Quando o estoque chega a zero, a opção de compra é desativada.

### 3. Carrinho de Compras

O usuário pode adicionar ingressos ao carrinho e acompanhar o valor total da compra.

Também é possível remover ingressos individualmente ou limpar todo o carrinho.

Uma funcionalidade importante é que, ao remover um ingresso antes da finalização da compra, a unidade retorna automaticamente ao estoque.

### 4. Formas de Pagamento

Na etapa de pagamento, o usuário pode escolher entre:

- **Pix:** gera um código aleatório para simular o pagamento.
- **Cartão de Crédito:** permite parcelar a compra em até 3 vezes.
- **Cartão de Débito:** disponibiliza os campos para preenchimento dos dados do cartão.

Os campos de cartão possuem máscaras automáticas para facilitar o preenchimento.

Ao finalizar a compra, o sistema realiza as validações necessárias, limpa o carrinho e mantém a quantidade de ingressos descontada do estoque.

**Observação:** o projeto é uma simulação de venda de ingressos. Não existe integração com bancos, operadoras de cartão ou serviços reais de pagamento.

---

## 💻 Explicação da Estrutura do Código

### 1. Estrutura HTML e Estilização

O HTML organiza os elementos que aparecem na tela, enquanto o Tailwind CSS é utilizado para deixar o site mais moderno e responsivo.

Principais recursos utilizados:

- `<!DOCTYPE html>`: identifica o documento como HTML5.
- `<html lang="pt-BR">`: define o idioma da página como português brasileiro.
- `Tailwind CSS`: framework utilizado para estilizar os elementos diretamente pelas classes HTML.
- `Google Fonts`: disponibiliza a fonte Inter, utilizada na identidade visual do projeto.
- `#modal-acesso`: responsável pela tela inicial de verificação de idade.
- `#conteudo-site`: contém o conteúdo principal, que permanece bloqueado até a validação.

As classes `blur-md`, `pointer-events-none` e `select-none` ajudam a impedir a interação com o conteúdo enquanto a tela de acesso está ativa.

### 2. Variáveis e Controle de Estoque

No JavaScript, são utilizadas variáveis para controlar os ingressos, os valores e os itens selecionados.

**`gerarEstoqueAleatorio(min, max)`**

Gera uma quantidade aleatória de ingressos disponíveis, utilizando `Math.random()` e `Math.floor()`.

**`estoqueIngressos`**

Armazena as informações de cada tipo de ingresso, como identificação do botão, preço e quantidade disponível.

**`carrinho` e `total`**

- `carrinho`: guarda os ingressos selecionados pelo usuário.
- `total`: armazena o valor total da compra.

**`DOMContentLoaded`**

Esse evento é executado quando o HTML termina de carregar. Ele também configura a data máxima permitida no campo de nascimento e atualiza os botões com as quantidades iniciais de ingressos.

### 3. Validação de Acesso

A função `validarAcesso(event)` verifica os dados informados pelo usuário.

Ela utiliza `event.preventDefault()` para impedir que a página seja recarregada durante o envio do formulário.

Depois, calcula a idade com base na data de nascimento. Caso o usuário tenha 18 anos ou mais, o conteúdo é liberado e uma mensagem de boas-vindas é apresentada.

### 4. Carrinho e Manipulação dos Elementos

Essa parte do código controla a entrada e a remoção de ingressos.

Principais funções:

- `atualizarBotaoEstoque(btnId)`: atualiza a quantidade disponível e desativa o botão quando não existem mais ingressos.
- `adicionar(nome, preco, btnId)`: adiciona um ingresso ao carrinho e desconta uma unidade do estoque.
- `removerItem(index)`: remove um ingresso específico e devolve a unidade ao estoque.
- `limpar()`: esvazia o carrinho e restaura as quantidades dos ingressos.
- `atualizarCarrinho()`: atualiza a lista de ingressos e recalcula o valor total.

Também é utilizado o `document.createElement('li')` para criar os itens do carrinho diretamente pelo JavaScript, sem precisar alterar manualmente o HTML.

### 5. Pagamento e Finalização da Compra

O sistema possui funções específicas para organizar a etapa de pagamento.

**`alternarPagamento()`**

Identifica a forma de pagamento escolhida e mostra os campos correspondentes.

Os campos de cartão aparecem quando o usuário escolhe Crédito ou Débito. Já a opção de parcelamento fica disponível somente para Cartão de Crédito.

**`mascaraCartao(input)` e `mascaraValidade(input)`**

São responsáveis por organizar automaticamente os números digitados pelo usuário.

- Número do cartão: adiciona espaços a cada quatro dígitos.
- Validade: organiza os números no formato mês/ano.

Para isso, são utilizadas expressões regulares (Regex), que ajudam a identificar e remover caracteres que não sejam números.

**`finalizar()`**

Essa função verifica se existem ingressos no carrinho e valida os campos necessários.

Quando a forma de pagamento escolhida é Pix, o sistema gera um código aleatório e apresenta a opção de copiá-lo.

Depois da finalização, o carrinho e o valor total são zerados. O estoque não é restaurado, pois a compra é considerada concluída na simulação.

**`copiarPix()`**

Permite copiar o código Pix para a área de transferência. Após a ação, o botão apresenta uma alteração visual para informar que o código foi copiado.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** estruturação do conteúdo.
- **Tailwind CSS:** estilização e responsividade.
- **JavaScript:** funcionalidades, validações, controle de estoque e carrinho.
- **Google Fonts:** utilização da fonte Inter.

## 🎯 Objetivo do Projeto

O desenvolvimento do VYBE teve como objetivo colocar em prática os conhecimentos de desenvolvimento web, trabalhando com estrutura HTML, estilização, manipulação do DOM, funções JavaScript, eventos e controle de dados.

O projeto também permitiu compreender melhor como funciona o processo de escolha de produtos, atualização de estoque e simulação de uma compra em um site.

## 📌 Considerações Finais

O VYBE reúne diferentes funcionalidades em uma única página, proporcionando uma experiência interativa para quem deseja conhecer eventos e simular a compra de ingressos.

Foi uma oportunidade de praticar e integrar os conhecimentos de HTML, CSS e JavaScript em um projeto com uma proposta mais próxima de uma aplicação real.