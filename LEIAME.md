# Destaque SuperVille — Implantação

Sistema de gestão do **Programa Destaque SuperVille**: cada área lança o que é dela, e o sistema calcula os 5 pilares, o ranking diário, os Destaques do Mês, a urna e o Destaque do Ano.
Piloto: **Vila Romana (Coriolano)**. Funciona em **Android, iPhone (iOS) e computador**, pelo navegador. Mesmo padrão do Portal de Chamados: um arquivo `index.html`, Firebase e GitHub Pages.

## Situação (08/12/2026)
- ✅ Sistema pronto em **modo demonstração** (dados fictícios, só no navegador) para validar as telas e as regras
- ⏳ Falta: criar o repositório `superville-destaque` no GitHub, o projeto Firebase `superville-destaque` e cadastrar os usuários (passos 6 a 9)
- Modo demonstração: abra o endereço com `?demo` no final

## Sumário
1. Como funciona
2. Como a pontuação é calculada
3. Quem vê o quê (perfis)
4. Fechamento do mês
5. Testar em modo demonstração
6. Criar o Firebase
7. Cadastrar os usuários
8. Regras de segurança do Firestore
9. Publicar no GitHub Pages
10. Definições que ainda estão em aberto

---

## 1. Como funciona

| Aba | Quem usa | O que faz |
|---|---|---|
| **Painel** | Gestão, RH, gerentes | Visão geral do mês: avaliados, pendências, setores, 1º lugar, média por pilar, evolução diária, top 10 com variação de posição |
| **Funcionários** | RH (edita), gestão e gerentes (consultam) | Cadastro único: admissão, transferência de setor (com histórico), desligamento, participação mês a mês |
| **RH** | RH | Ocorrências (Registrada → Em apuração → Validada ou Improcedente), conduta por critério, férias e afastamentos, quem está fora da disputa e por quê |
| **Avaliações** | Líderes e gerentes | Lista dos funcionários do seu setor com os 5 pilares; Desempenho, Diferencial e pontos extras; salvar rascunho e concluir depois |
| **Questionário** | Líderes e gerentes | 8 perguntas de 1 a 5 por funcionário. Guarda cada resposta e gera a Avaliação da Liderança |
| **Resultado do setor** | Responsável por indicadores | Faturamento x meta (até 50 pts) e perdas x meta (até 50 pts). Igual para todos do setor |
| **Classificação** | Gestão, RH, gerentes, líderes (só o seu setor) | Ranking por setor, ranking geral, 5 pilares por funcionário, evolução diária com fotografia de cada dia |
| **Destaques e urna** | RH, Gestão, Marketing (só os validados) | Destaques do Mês oficiais, indicações para a urna, validação final, lista definitiva e registro do sorteio |
| **Administração** | Administrador | Parâmetros, escala e critérios do questionário, matriz de descontos, lojas e setores, usuários, histórico de alterações, testes |

**Rastreabilidade:** todo lançamento grava quem fez, quando, o valor anterior, o novo valor e a justificativa (obrigatória para alterar uma avaliação já concluída). Consulte em Administração › Histórico de alterações e na ficha de cada funcionário.

## 2. Como a pontuação é calculada

Uma única regra (o `Motor` dentro do `index.html`) serve todas as telas.

| Pilar | Origem | Pontos |
|---|---|---|
| Conduta e Conformidade | RH: 100 menos as ocorrências **validadas** | 0 a 100 |
| Avaliação da Liderança | Questionário: média das 8 respostas pela escala (5=100, 4=90, 3=80, 2=60, 1=40) | 0 a 100 |
| Desempenho Individual | Líder | 0 a 100 |
| Resultado do Setor | Indicadores: desempenho até 50 + perdas até 50 | 0 a 100 |
| Diferencial | Líder | 0 a 100 |

**Nota = soma dos 5 pilares ÷ 50** (máximo 10). Todos começam com 100 em cada pilar.
**Pontos extras não mudam a nota**: entram só no desempate. Ordem de desempate: nota → extras → Diferencial → Conduta → Desempenho. Empatou em tudo: RH e Gestão decidem.

Fica fora da disputa do mês (sem perder pontos): desligado, menos de 30 dias de casa, férias no mês, afastamento acima de 15 dias, falta grave validada e avaliação não concluída no fechamento.
Ocorrência registrada ou em apuração **não desconta**. Acidente ou afastamento sozinhos não descontam: só o descumprimento de segurança comprovado.

**Mês em andamento:** entram no ranking provisório os funcionários com avaliação concluída. O ranking muda a cada lançamento e o sistema guarda uma **fotografia por dia** (a primeira pessoa que abre o sistema no dia grava a do dia anterior).

## 3. Quem vê o quê (perfis)

| Perfil | Pode |
|---|---|
| **Administrador** (Vinicius) | Tudo, inclusive parâmetros |
| **RH** | Cadastro, elegibilidade, ocorrências, validar extras, consolidar o mês, validar a urna |
| **Líder** | Avaliar só os funcionários do(s) seu(s) setor(es); vê a classificação do seu setor |
| **Gerente** (Messias, Maria, Felipe) | Avaliar os setores dele, acompanhar a loja inteira, ver valores em R$ |
| **Responsável por indicadores** | Lançar faturamento e perdas dos setores |
| **Gestão / Diretoria** | Visão geral, aprovar o resultado oficial, sorteio, ver valores em R$ |
| **Marketing** | Consultar os Destaques do Mês validados |

Valores em R$ dos setores aparecem só para gestores, com o botão **Mostrar/Ocultar valores R$**. Os demais veem só percentuais e pontos.

## 4. Fechamento do mês

1. O mês fica **Em acompanhamento (provisório)** enquanto os lançamentos acontecem.
2. O **RH** abre Classificação › **Consolidar mês**. O sistema avisa quantas avaliações faltam; quem ficar sem avaliação concluída sai da disputa do mês.
3. A **Gestão** abre Classificação › **Aprovar resultado oficial** (ou **Devolver ao RH**).
4. Mês oficial: os Destaques do Mês ficam validados, o mês entra na urna e os lançamentos daquele mês ficam somente leitura.

**Urna:** o 1º geral entre os Destaques do Mês vai para a urna. Se ele já tinha sido 1º antes, ganha mais uma participação e o 2º geral também entra.
**Destaque do Ano:** o RH valida cada participante apto, gera a **lista definitiva** e, na confraternização, o resultado do sorteio é registrado no sistema.

## 5. Testar em modo demonstração

Abra `.../superville-destaque/` (ou com `?demo` depois que o Firebase estiver ligado) e entre com usuário e senha de teste. O botão **Roteiro de teste e usuários** na entrada mostra o que testar e os acessos:

| Perfil | Usuário | Senha |
|---|---|---|
| Gestão / Diretoria | diretoria | gestao123 |
| RH | rh | rh123 |
| Administrador | vinicius | admin123 |
| Gerentes | messias, maria, felipe | gerente123 |
| Líderes | david, lucas, zezinho, francisco, gabriel, carol, elis, romana, kelly, stella, everson | lider123 |
| Indicadores | indicadores | ind123 |
| Marketing | marketing | mkt123 |

Esses acessos valem só para a versão de teste. No uso real, cada pessoa entra com e-mail e senha cadastrados no Firebase.
 A base de teste usa os **160 funcionários reais da Vila Romana** (nome, setor e cargo da lista do RH, sem salários) com **notas simuladas**, mais **12 funcionários TESTE** fictícios. Faltas, ocorrências, afastamentos e desligamentos simulados ficam só nos funcionários TESTE. Encarregados, supervisores e gerentes não concorrem: são os avaliadores. A data de admissão real ainda não foi informada (aparece como "não informada"). Meses de jan a nov/2026 estão oficiais e dezembro em andamento (data de referência 08/12/2026, editável em Administração › Parâmetros).
Em **Administração › Testes do sistema** há 16 cenários do manual (empate resolvido por extras, empate total, férias, admissão recente, afastamento, acidentes, ocorrência em apuração, transferência, questionário, urna com 1º repetido, desligado e falta grave depois de indicado). Todos devem aparecer com ✅. **Restaurar base** volta tudo ao original.

## 6. Criar o Firebase

1. Acesse https://console.firebase.google.com › **Adicionar projeto** › nome `superville-destaque`.
2. **Authentication › Primeiros passos › E-mail/senha › Ativar**.
3. **Authentication › Configurações › Domínios autorizados › Adicionar domínio** › `viniciussuperville-web.github.io`.
4. **Firestore Database › Criar banco de dados** › local `southamerica-east1 (São Paulo)` › modo produção.
5. **Configurações do projeto (engrenagem) › Seus apps › Web (</>)** › registre "Destaque" e copie o `firebaseConfig`.
6. Cole no `index.html`, no bloco **CONFIGURAÇÃO**, em `FIREBASE_CONFIG`.
7. Firestore › **Iniciar coleção** `config` › documento `programa`: copie o objeto `config` do `base-demo.json` (parâmetros, escala, critérios, matriz, setores). Crie também o documento `config/urna` vazio.

## 7. Cadastrar os usuários

1. **Authentication › Usuários › Adicionar usuário**: e-mail e senha de cada pessoa. Copie o **UID**.
2. Firestore › coleção `usuarios` › documento com o **UID** como ID, campos:
   - `nome` (texto), `cargo` (texto), `perfil` (admin, rh, gestao, gerente, lider, indicadores ou marketing)
   - `loja`: `Vila Romana` · `setores` (lista) para líder e gerente, com o nome exato do setor.
3. Funcionários: importe a lista do RH para a coleção `funcionarios` (ID = matrícula; campos `mat`, `nome`, `loja`, `setor`, `cargo`, `adm`, `desl`, `hist`). **A data de admissão é obrigatória** para a regra dos 30 dias.

## 8. Regras de segurança do Firestore

Firestore Database › **Regras** › cole o conteúdo do arquivo `firestore.rules` › **Publicar**.
Elas garantem no servidor o que as telas já mostram: líder só grava avaliação do próprio setor, RH grava ocorrências, só a Gestão aprova o mês, mês oficial fica fechado e o histórico de alterações não pode ser apagado.

## 9. Publicar no GitHub Pages

1. No GitHub, crie o repositório `superville-destaque` (público, como os outros sistemas).
2. Envie todos os arquivos desta pasta (`index.html`, `base-demo.json`, `fontes/`, ícones, `manifest.webmanifest`, `sw.js`, `firestore.rules`, este LEIAME).
3. **Settings › Pages › Branch: main / root › Save**. Endereço: `https://viniciussuperville-web.github.io/superville-destaque/`
4. A cada publicação, mude `VERSAO_APP` no bloco CONFIGURAÇÃO.

## 10. Definições que ainda estão em aberto

- **8º critério do questionário:** está como "Trabalho em equipe" (provisório). Troque em Administração › Critérios do questionário.
- **Limite de pontos extras (20/mês)** e **afastamento máximo (15 dias)**: premissas, confirmar com o RH.
- **Escala do questionário** (5=100 … 1=40) e **regra do setor** (perdas zeram no dobro da meta): confirmar com a Gestão.
- **Matriz de descontos**: usar a versão aprovada pelo SuperVille.
- **Indicadores por setor**: hoje todos usam faturamento e perdas; setores sem faturamento próprio (Limpeza, Estacionamento, Administrativo) precisam de um indicador definido.
