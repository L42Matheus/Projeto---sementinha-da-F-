# Sementinhas da Fé

Pequenas histórias, grandes ensinamentos.

PWA em português para famílias. Dez adaptações bíblicas, quatro mundos, missões, seis orações, atividades e jardim pessoal. O dia de instalação abre com A ovelhinha perdida. A seleção diária avança à meia-noite local. A tela inicial prioriza a última fase aberta ou a próxima fase da aventura. Todas as histórias estão disponíveis desde o começo.

## Executar

Use Node.js 24 com npm. Rode `npm ci` e `npm run dev`. Para produção rode `npm run build` e `npm start` (porta 8080 ou PORT). Use `npm test` para as regras e, após o build, `npm run e2e` com Google Chrome instalado. O teste abre um navegador temporário isolado, usa a porta local 4176 e simula queda de rede. Para verificar a publicação use `URL=https://seu-dominio npm run e2e`.

### Instruções faladas

Em Atividades e nos desafios de cada fase, toque em **Ouvir instruções**. A narração segue a velocidade escolhida em Acessibilidade e pode ser pausada ou repetida. A mudança de nível ou de tela interrompe a fala. O áudio começa apenas por escolha da criança.

As instruções ficam em src/data/instructions.json, na ordem de games em extras.json. Um trecho serve aos dois níveis quando o enunciado é igual. Nos desafios a narração usa o primeiro campo de cada entrada em quests.json. Ao trocar perguntas ou figuras, confira também a ordem das opções faladas.

## Arquitetura e conteúdo

O [Frank Korean](https://github.com/akitaonrails/frank-korean) usa Hugo, histórias ordenadas com metadados de nível e idade, áudio por trecho, ajuda por toque, perguntas de recuperação e vocabulário no navegador. Aqui o leitor em React e JavaScript usa cenas curtas, curiosidades, perguntas e revisitas livres. Nenhum conteúdo, tema ou código daquela obra foi incorporado.

- src/main.jsx contém a navegação, leitor, voz, configurações e jardim. src/model.js reúne regras puras. src/games.jsx implementa atividades. src/art.jsx reúne formas SVG originais. O tema usa Fredoka em títulos, Nunito em textos, fundo creme, verde em ações e tons pastel por categoria.
- Para acrescentar uma história, duplique um registro de src/data/stories.json. Use id novo e estável, world a partir de zero, título, referência, idade, objetivo, valor, cenas, curiosidade, reflexão, missão e prêmio. A primeira das três opções é a correta. A interface alterna a posição. Use uma chave art existente para reutilizar um cenário. Desenhos novos podem ser acrescentados em Scene. Preserve a ordem dos primeiros registros usados em jogos e sugestões.
- src/data/extras.json define mundos, paleta de flores, orações, emoções e catálogo de atividades. O jardim associa conquistas a posições livres e troca duas posições ao mover. Não há penalidades.
- IndexedDB via idb-keyval armazena perfis, apelidos, progresso e preferências neste navegador. Não há conta, anúncios, analytics nem sincronização. A escolha de emoção não é salva. Para apagar perfis use Perfil → Área dos responsáveis. O cálculo é uma barreira simples para crianças pequenas, sem autenticação forte. Os perfis são selecionáveis por todos no dispositivo. Evite nomes reais. Apagar dados do navegador também apaga o jardim.
- offline.js gera o service worker versionado no build. Abra em HTTPS ou localhost e aguarde o primeiro carregamento completo antes de desconectar. Instale pelo menu do navegador ou use Adicionar à Tela de Início. Feche as abas antigas para ativar atualizações.

## Railway

Conecte o repositório na branch main em um serviço Railway. O Dockerfile executa npm ci e o build. A imagem final serve apenas dist pelo Node. Configure PORT=8080 se necessário, gere o domínio HTTP na porta 8080 e verifique a raiz. Dispensa banco, volume e chaves de API.

## Limites e validações pendentes

Os 99 arquivos MP3 em public/audio foram sintetizados previamente em português com a voz F5 do [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) ([OpenRAIL](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE)). A edição de entonação foi feita com Praat e o volume foi normalizado com FFmpeg. Os arquivos são distribuídos com o aplicativo. A síntese não roda no aparelho. O navegador armazena os áudios junto com o app após a primeira carga. A pronúncia sintética pode variar. Para novos textos adicione o caminho em src/data/audio.json usando como chave o texto exato da leitura. Na ausência de uma faixa, a Web Speech API depende da voz disponível no aparelho. As cenas variam composições SVG compartilhadas. Orações e algumas atividades usam emojis do sistema. A música é gerada localmente e começa desativada. Não há envio de notificações nem compartilhamento externo. Uma conquista por história, tipo de atividade e dia de missão. O controle de estímulos não tem finalidade clínica. Faltam validação com famílias e pessoas autistas, revisão pedagógica, auditoria WCAG e avaliação de privacidade antes de ampliar o uso institucional.

## Licenças de terceiros

React, React DOM, Vite e Prettier usam MIT. Lucide React usa ISC e inclui ícones derivados de Feather sob MIT. idb-keyval e Playwright usam Apache-2.0. Nunito e Fredoka via Fontsource usam SIL OFL 1.1. Veja os arquivos de licença dos pacotes instalados e o package-lock.json para versões e dependências transitivas. Emojis são renderizados pelo dispositivo.


## Mapa da aventura

O mapa deixa os quatro mundos abertos. Cada fase rende uma estrela pela pergunta, outra por encontrar todos os brotos e a terceira pelo desafio de figuras configurado em src/data/quests.json. As recompensas de mundo são concedidas quando todas as perguntas daquele mundo forem concluídas. O perfil preserva as conquistas anteriores. Para incluir um desafio, use o identificador da história com a instrução, a figura-alvo, cinco distratores e o nome acessível do alvo.
