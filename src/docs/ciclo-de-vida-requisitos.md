# Ciclo de vida dos requisitos do MiniBlog

O diagrama d o fluxo dos requisitos do MiniBlog, a identificação de uma necessidade até sua disponibilização, manutenção ou retirada. Ele foi elaborado com PlantUML, considerando as HUs do projeto

![Diagrama de estados do ciclo de vida dos requisitos do MiniBlog](../../docs/diagramas/pngs/ciclo-de-vida-requisitos.png)

O [caminho pro arquivo do plantuml](../../docs/diagramas/uml/ciclo-de-vida-requisitos.puml)

## Estados

| Estado                 | Significado no projeto                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Identificado**       | Registro de uma necessidade de usuário ou da equipe.                                                                            |
| **Especificado**       | O requisito é documentado, como uma HU com seus critérios de aceitação.                                                         |
| **Em validação**       | Aqui é revisada com as pra confirmar que atende a o necessário                                                                  |
| **Aprovado**           | O requisito foi aceito e pode ser implementado.                                                                                 |
| **Em desenvolvimento** | Implementação o requisito.                                                                                                      |
| **Implementado**       | Verificação do que foi implementado.                                                                                            |
| **Em verificação**     | A implementação é comparada com os critérios de aceitação. Se houver algua falha, o requisito retorna ao desenvolvimento.       |
| **Disponibilizado**    | Os critérios foram atendidos e a funcionalidade foi disponibilizada                                                             |
| **Em manutenção**      | Uma funcionalidade disponibilizada está recebendo correções.                                                                    |
| **Retirado**           | O requisito foi rejeitado ou a funcionalidade foi descontinuada; o registro permanece caso precise ser utilizado para consulta. |
