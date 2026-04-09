export interface ChatOption {
  id: string;
  label: string;
  promptKey: string;
}

export const CHAT_OPTIONS: ChatOption[] = [
  { id: 'buy_tickets',   label: '🎟 Acheter mes billets',    promptKey: 'buy_tickets'   },
  { id: 'my_tickets',    label: '🎫 Mes billets',            promptKey: 'my_tickets'    },
  { id: 'venue_info',    label: '🏟 Infos sur la salle',     promptKey: 'venue_info'    },
  { id: 'show_info',     label: '🎭 Infos sur mon spectacle', promptKey: 'show_info'    },
  { id: 'contact',       label: '📞 Nous contacter',         promptKey: 'contact'       },
];
