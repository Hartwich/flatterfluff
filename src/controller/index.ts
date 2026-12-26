import { flatterfluffManifest } from "../manifest.js";
import type { SupportedLanguage } from "@open-party-lab/game-core";
import type {
  FlatterfluffAimInput,
  FlatterfluffShootInput,
  FlatterfluffState
} from "../protocol.js";

interface ControllerActionButtonModel {
  id: string;
  label: string;
  accentColor?: string;
  disabled?: boolean;
  hapticPattern?: number | number[];
  onPress: () => void;
}

interface VirtualJoystickLayoutModel {
  kind: "virtual_joystick";
  title: string;
  subtitle?: string;
  helperText?: string;
  stickHint?: string;
  cleanChrome?: boolean;
  disabled: boolean;
  accentColor?: string;
  resetKey: string;
  centerLabel?: string;
  actionButtons?: ControllerActionButtonModel[];
  actionButtonColumns?: 1 | 2 | 3 | 4;
  onMoveChange: (moveX: number, moveY: number) => void;
}

interface ControllerGameRenderContext {
  state: {
    preferredLanguage?: SupportedLanguage;
    room?: { language?: SupportedLanguage } | null;
    player?: { id: string; color?: string } | null;
    game?: {
      phase?: string;
      roundNumber?: number;
      state?: unknown;
    } | null;
  };
  onInput(input: unknown): void;
}

function createAimInput(
  playerId: string,
  aimX: number,
  aimY: number
): FlatterfluffAimInput {
  return {
    type: "aim",
    playerId,
    aimX,
    aimY,
    sentAt: Date.now()
  };
}

function createShootInput(playerId: string): FlatterfluffShootInput {
  return { type: "shoot", playerId, sentAt: Date.now() };
}

export function buildFlatterfluffControllerModel(
  context: ControllerGameRenderContext
): VirtualJoystickLayoutModel {
  const language = context.state.room?.language ?? context.state.preferredLanguage;
  const words = {
    de: { aim: "ZIEL", wait: "WARTEN", fire: "FEUER" }, en: { aim: "AIM", wait: "WAIT", fire: "FIRE" },
    es: { aim: "APUNTAR", wait: "ESPERA", fire: "DISPARAR" }, fr: { aim: "VISER", wait: "ATTENDS", fire: "TIRER" }, "pt-BR": { aim: "MIRAR", wait: "AGUARDE", fire: "ATIRAR" }
  }[language ?? "de"];
  const playerId = context.state.player?.id ?? "";
  const gameState = (context.state.game?.state ?? null) as FlatterfluffState | null;
  const player = gameState?.players.find((entry) => entry.playerId === playerId);
  const playing = context.state.game?.phase === "playing";
  const canPlay = playing && Boolean(player);
  const reloading =
    player?.reloadEndsAt !== null &&
    player?.reloadEndsAt !== undefined &&
    (gameState?.serverNow ?? 0) < player.reloadEndsAt;
  return {
    kind: "virtual_joystick",
    title: flatterfluffManifest.translations[language ?? "de"].displayName,
    cleanChrome: true,
    disabled: !canPlay,
    accentColor: player?.color ?? context.state.player?.color ?? "#22d3ee",
    resetKey: `${context.state.game?.roundNumber ?? 0}:${context.state.game?.phase ?? "idle"}`,
    centerLabel: words.aim,
    actionButtonColumns: 1,
    actionButtons: [
      {
        id: "shoot",
        label: reloading ? words.wait : words.fire,
        accentColor: "#f97316",
        hapticPattern: 45,
        disabled: !canPlay || reloading,
        onPress: () => {
          if (playerId && canPlay) {
            context.onInput(createShootInput(playerId));
          }
        }
      }
    ],
    onMoveChange: (moveX, moveY) => {
      if (playerId && (canPlay || (moveX === 0 && moveY === 0))) {
        context.onInput(createAimInput(playerId, moveX, moveY));
      }
    }
  };
}

export const controllerGame = {
  id: flatterfluffManifest.id,
  layoutKey: "virtual_joystick",
  buildLayout(context: ControllerGameRenderContext) {
    return buildFlatterfluffControllerModel(context);
  }
} as const;
