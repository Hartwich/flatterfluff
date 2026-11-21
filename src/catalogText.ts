import type { LocalizedGameTextMap } from "@open-party-lab/game-core";

export const flatterfluffText = {
  "de": {
    "displayName": "Flatterfluff",
    "description": "Rasante Zuckerprärie-Zieljagd mit geflügelten Marshmallows, Nachladen, Munitionskisten und bis zu sechs farbigen Fadenkreuzen.",
    "lobbySetup": {
      "title": "Flatterfluff Setup",
      "description": "Wählt Zeitjagd oder eine offene Endlosrunde.",
      "fields": {
        "mode": {
          "label": "Spielmodus",
          "options": {
            "timed": {
              "label": "Zeitjagd",
              "description": "Sammelt vor Ablauf der Uhr so viele Punkte wie möglich."
            },
            "endless": {
              "label": "Endlos",
              "description": "Spielt ohne Zeitlimit, bis der Host die Runde beendet."
            }
          }
        },
        "roundSeconds": {
          "label": "Rundenzeit",
          "description": "Dauer der Zeitjagd in Sekunden."
        }
      }
    },
    "visual": {
      "eyebrow": "Zieljagd"
    }
  },
  "en": {
    "displayName": "Flutterfluff",
    "description": "A fast-paced candy-prairie target shoot with winged marshmallows, reloading, ammo crates and up to six colourful crosshairs.",
    "lobbySetup": {
      "title": "Flutterfluff setup",
      "description": "Choose a timed hunt or an open-ended round.",
      "fields": {
        "mode": {
          "label": "Game mode",
          "options": {
            "timed": {
              "label": "Timed hunt",
              "description": "Score as many points as possible before time runs out."
            },
            "endless": {
              "label": "Endless",
              "description": "Play without a time limit until the host ends the round."
            }
          }
        },
        "roundSeconds": {
          "label": "Round duration",
          "description": "Length of the timed hunt in seconds."
        }
      }
    },
    "visual": {
      "eyebrow": "Flap"
    }
  },
  "es": {
    "displayName": "Flatterfluff",
    "description": "Caza de objetivos a toda velocidad en una pradera de caramelos, con malvaviscos alados, recargas y cajas de munición.",
    "lobbySetup": { "title": "Configuración de Flatterfluff", "description": "Elijan una cacería contrarreloj o una ronda sin límite.", "fields": {
      "mode": { "label": "Modo de juego", "options": {
        "timed": { "label": "Cacería contrarreloj", "description": "Consigue tantos puntos como puedas antes de que se acabe el tiempo." },
        "endless": { "label": "Sin límite", "description": "Juega sin límite de tiempo hasta que el anfitrión termine la ronda." }
      } },
      "roundSeconds": { "label": "Duración de la ronda", "description": "Duración de la cacería contrarreloj en segundos." }
    } }, "visual": { "eyebrow": "Caza de objetivos" }
  },
  "fr": {
    "displayName": "Flatterfluff",
    "description": "Une chasse aux cibles rapide dans une prairie sucrée, avec des marshmallows ailés, des rechargements et des caisses de munitions.",
    "lobbySetup": { "title": "Configuration de Flatterfluff", "description": "Choisissez une chasse chronométrée ou une manche sans limite.", "fields": {
      "mode": { "label": "Mode de jeu", "options": {
        "timed": { "label": "Chasse chronométrée", "description": "Marquez autant de points que possible avant la fin du temps." },
        "endless": { "label": "Sans fin", "description": "Jouez sans limite de temps jusqu’à la fin de la manche décidée par l’hôte." }
      } },
      "roundSeconds": { "label": "Durée de la manche", "description": "Durée en secondes de la chasse chronométrée." }
    } }, "visual": { "eyebrow": "Cibles" }
  },
  "pt-BR": {
    "displayName": "Flatterfluff",
    "description": "Caça a alvos em alta velocidade numa pradaria doce, com marshmallows alados, recargas e caixas de munição.",
    "lobbySetup": { "title": "Configuração do Flatterfluff", "description": "Escolham uma caça cronometrada ou uma rodada sem limite.", "fields": {
      "mode": { "label": "Modo de jogo", "options": {
        "timed": { "label": "Caça cronometrada", "description": "Faça o máximo de pontos antes que o tempo acabe." },
        "endless": { "label": "Sem fim", "description": "Jogue sem limite de tempo até o anfitrião encerrar a rodada." }
      } },
      "roundSeconds": { "label": "Duração da rodada", "description": "Duração da caça cronometrada em segundos." }
    } }, "visual": { "eyebrow": "Alvos" }
  }
} as const satisfies LocalizedGameTextMap;
