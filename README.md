## Webscrapping usando o Google Imagens

**Limitações**
- Só é possível realizar a busca de imagens no google imagens
- A resolução das imagens é baixa, pois o script pega as imagens da pagina inicial (Não realiza o clique e pega a imagem com a resolução total)
- Só é possível filtrar por uma string de busca, não sendo possível pegar imagens em uma formato ou tamanho específico


**Como usar**
```
# Instalar as Dependências
npm install

# Rodar o script
node get_image.js string+de+busca path/para/download.png

# Rodar um exemplo
node index.js
```


**Funcionamento**

O script basicamente abre um navegador temporário, pega o DOM, deixa salvo em uma constante e depois realiza a busca da imagem com jQuery, a imagem vem em base64, então basta converter para imagem e salvar em um arquivo,
para evitar bloqueio do IP por suspeita da google, os headers de user-agent são alterados randomicamente


**Melhorias Possíveis**
- Novas fontes de imagens (Bing, DuckDuckGo, Pinterest, etc)
- Tentar quebrar a lógica de anti-scrapping da google e obter as imagens com maior resolução (Isso é um jogo de gato e rato, sempre vai mudar)
