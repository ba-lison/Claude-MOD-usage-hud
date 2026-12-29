<picture>
  <source media="(max-width: 599px) and (prefers-color-scheme: dark)" srcset="assets/readme/capa-celular-escuro.png">
  <source media="(max-width: 599px)" srcset="assets/readme/capa-celular-claro.png">
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/capa-escuro.png">
  <img src="assets/readme/capa-claro.png" alt="usage-hud · Retome a tarefa em outra conversa. Uma pessoa leva o resumo do trabalho de uma conversa para outra." width="1280">
</picture>

<h1 align="center">usage-hud</h1>

<p align="center">Acompanhe a sessão no Claude Code e salve um resumo para continuar em outra conversa.</p>

<p align="center">
  <img alt="formato: mod" src="https://img.shields.io/badge/formato-mod-2347B0?style=flat-square">
  <img alt="idioma: pt-BR" src="https://img.shields.io/badge/idioma-pt--BR-525A68?style=flat-square">
  <a href="LICENSE"><img alt="licença: MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-525A68?style=flat-square"></a>
</p>

<p align="center">
  <a href="#começar-a-usar">Começar a usar</a> &nbsp; / &nbsp;
  <a href="#demonstração-e-recursos">Ver recursos</a> &nbsp; / &nbsp;
  <a href="#documentação-e-ajuda">Documentação</a>
</p>

---

## Sobre o projeto

O **usage-hud** é um mod do Claude Code que reúne, acima do campo de mensagem, três sinais úteis durante uma tarefa longa: o que a sessão está fazendo, quanto da janela de uso foi consumido e quanto do contexto está ocupado. Quando chega a hora de trocar de conversa, ele também prepara um handoff em arquivo para você retomar o trabalho.

O Rei Clawd muda de pose conforme os eventos da sessão. As barras acompanham os dados de uso e contexto fornecidos pelo Claude Code. O handoff reúne o estado do trabalho em um resumo para a próxima conversa.

## Demonstração e recursos

As imagens são ilustrações da interface com valores de exemplo, não capturas de uma sessão ativa.

![HUD com status da sessão e barras de uso](assets/readme/demo-hud.svg)

### Status, janela e contexto

O Rei Clawd usa poses para indicar estados como leitura, edição, terminal, espera e conclusão. A barra **Janela 5h** mostra o consumo e o horário de renovação quando esses dados estão disponíveis. **Contexto** mostra a ocupação observada em tokens e porcentagem. O ambiente só informa o uso da janela depois da primeira resposta; até lá, o HUD sinaliza que está aguardando esse dado.

![Variação das barras conforme o consumo aumenta](assets/readme/demo-barras.svg)

A interface também funciona no terminal, em formato textual. No app desktop, aparece como cartão; em ambos os casos as informações vêm dos eventos da sessão.

### Handoff para outra conversa

![Prévia ilustrativa do handoff salvo e das opções de continuidade](assets/readme/demo-handoff-pronto.svg)

**Gerar handoff** pede ao modelo um resumo curto com objetivo, estado, decisões, arquivos relevantes, bloqueios e próximo passo. O resultado fica em `.claude/handoff/latest.md`, com uma cópia datada, e pode ser copiado para a área de transferência. **Limpar e continuar** usa `/clear` na sessão atual e prepara a instrução de leitura; em uma sessão nova, o mod oferece retomar um handoff recente. A sugestão aparece uma vez a partir de 50% de contexto; acima de 73% há também a opção de compactar a sessão.

## Começar a usar

Use um ambiente Claude Code que ofereça a API de mods importada pelo plugin. A instalação começa no terminal, com o comando:

~~~text
/plugin install usage-hud --marketplace ba-lison/Claude-MOD-usage-hud
~~~

Confirme a adição do marketplace com `y`, aceite o escopo `user` e abra uma sessão nova para carregar o mod. O comando `/plugin install` não está disponível na aba Code do app; depois de instalado pelo terminal, o HUD aparece no app desktop. A janela de cinco horas só ganha valor depois da primeira resposta da sessão.

Para continuar em outra conversa, gere o handoff e confira o arquivo antes de confiar nele. O resumo é automático e pode omitir informação. Se escolher **Limpar e continuar**, envie a instrução preparada; se abrir uma sessão separada, use **Retomar** quando a oferta aparecer.

## Documentação e ajuda

- [Decisões de interface](https://github.com/ba-lison/Claude-MOD-usage-hud/blob/main/docs/prototipo/DECISOES.md)
- [Diagnóstico e fluxo do handoff](https://github.com/ba-lison/Claude-MOD-usage-hud/blob/main/docs/prototipo/HANDOFF-V2.md)
- [Poses do Rei Clawd](https://github.com/ba-lison/Claude-MOD-usage-hud/blob/main/assets/poses.svg)
- [Código do registro e texto do handoff](https://github.com/ba-lison/Claude-MOD-usage-hud/blob/main/hooks/register.tsx)

Para tirar dúvidas ou relatar um problema, [abra uma issue](https://github.com/ba-lison/Claude-MOD-usage-hud/issues).

## Autoria e licença

Desenvolvido por [Alison Cruz](https://github.com/ba-lison) · **BALISON**.

Distribuído sob a [licença MIT](LICENSE).

---

<p align="center">
  <a href="https://github.com/ba-lison">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/readme/assinatura-escuro.svg">
      <img src="assets/readme/assinatura-claro.svg" alt="Alison · BALISON" width="110">
    </picture>
  </a>
  <br>
  <sub>Tecnologia com traço humano.</sub>
</p>
