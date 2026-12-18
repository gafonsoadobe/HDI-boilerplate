/* eslint-disable */ /* exported from Adobe Brand Concierge: keep as-is */
window.styleConfiguration = {
  "id": "3efcc361-d840-4492-a4f9-5fde4bdfb51c",
  "name": "HDI SEGUROS_26-12-17_3efcc361-d840-4492-a4f9-5fde4bdfb51c",
  "metadata": {
    "brandName": "HDI SEGUROS",
    "version": "1.0.0",
    "language": "pt-BR",
    "namespace": "brand-concierge"
  },
  "behavior": {
    "multimodalCarousel": {
      "cardClickAction": "openLink"
    },
    "input": {
      "enableVoiceInput": false,
      "continuousVoiceMode": false,
      "disableMultiline": true,
      "showAiChatIcon": {
        "icon": ""
      }
    },
    "chat": {
      "messageAlignment": "normal",
      "messageWidth": "100%"
    },
    "privacyNotice": {
      "title": "Privacy Notice",
      "text": "Your use of this automated chatbot constitutes your consent that the personal information you provide in the chat session can be collected, used, disclosed, and retained by YourBrand and service providers acting on YourBrand's behalf in accordance with the YourBrand {Privacy Policy}. Please do not provide sensitive personal information (such as financial or health information) in the chatbot.",
      "links": [
        {
          "text": "Privacy Policy",
          "url": "<your-privacy-policy-url>"
        }
      ]
    },
    "meetingForm": {
      "fieldsPerRow": 2,
      "fieldLayoutRules": {
        "textInputs": {
          "allowTwoColumns": true,
          "fieldTypes": [
            "string",
            "email",
            "tel",
            "number"
          ],
          "identifyBy": null
        },
        "dropdowns": {
          "allowTwoColumns": false,
          "fieldTypes": [
            "select"
          ],
          "identifyBy": "hasOptions"
        },
        "checkboxes": {
          "allowTwoColumns": false,
          "fieldTypes": [
            "boolean",
            "checkbox"
          ],
          "identifyBy": null
        }
      },
      "title": {
        "text": "Agende uma reunião",
        "alignment": "left"
      },
      "subtitle": {
        "text": "Estamos aqui para ajudar. Escolha um horário para conversar conosco.",
        "alignment": "left"
      },
      "buttons": {
        "submit": {
          "text": "Agendar",
          "alignment": "left"
        },
        "cancel": {
          "text": "Cancelar",
          "alignment": "left"
        }
      }
    },
    "calendarWidget": {
      "title": {
        "text": "Escolha um horário",
        "alignment": "left"
      },
      "subtitle": {
        "text": "Selecione um horário que seja conveniente para você.",
        "alignment": "left"
      },
      "postTitle": {
        "text": "Uma vez confirmado, você receberá um convite de calendário com todos os detalhes. O especialista já terá o contexto desta conversa, então não será necessário repetir nada. Estamos ansiosos para conectá-lo ao especialista certo!",
        "alignment": "left"
      },
      "buttons": {
        "confirm": {
          "text": "Confirmar",
          "alignment": "left"
        },
        "cancel": {
          "text": "Cancelar",
          "alignment": "left"
        }
      }
    },
    "productCard": {
      "actionButtonSize": "S"
    },
    "b2bLiveChat": {
      "enabled": true
    }
  },
  "disclaimer": {
    "text": "Os serviços fornecidos por HDI SEGUROS estão sujeitos aos nossos Termos de Uso.",
    "links": [
      {
        "text": "Terms of Use",
        "url": "https://www.hdiseguros.com.br/politica-de-privacidade"
      }
    ]
  },
  "text": {
    "welcome.heading": "Bem-vindo à HDI SEGUROS",
    "welcome.subheading": "Estamos aqui para ajudar você com seguros de carro, moto, residência e muito mais.",
    "input.placeholder": "Como podemos ajudar você hoje?",
    "input.messageInput.aria": "Digite sua mensagem",
    "input.send.aria": "Enviar mensagem",
    "input.aiChatIcon.tooltip": "Assistente virtual HDI SEGUROS",
    "input.mic.aria": "Ativar entrada por voz",
    "card.aria.select": "Selecionar esta opção",
    "carousel.prev.aria": "Anterior",
    "carousel.next.aria": "Próximo",
    "scroll.bottom.aria": "Ir para o final da conversa",
    "error.network": "Ocorreu um erro de conexão. Tente novamente.",
    "loading.message": "Carregando...",
    "feedback.dialog.title.positive": "Feedback positivo",
    "feedback.dialog.title.negative": "Feedback negativo",
    "feedback.dialog.question.positive": "O que você gostou?",
    "feedback.dialog.question.negative": "O que podemos melhorar?",
    "feedback.dialog.notes": "Notas adicionais",
    "feedback.dialog.submit": "Enviar",
    "feedback.dialog.cancel": "Cancelar",
    "feedback.dialog.notes.placeholder": "Escreva aqui suas sugestões ou comentários...",
    "feedback.toast.success": "Obrigado pelo seu feedback!",
    "feedback.thumbsUp.aria": "Gostei",
    "feedback.thumbsDown.aria": "Não gostei",
    "feedback.title": "Nos envie seu feedback",
    "feedback.positive.title": "O que você gostou?",
    "feedback.negative.title": "O que podemos melhorar?",
    "feedback.submitButton": "Enviar",
    "feedback.positive.options": "",
    "feedback.negative.options": ""
  },
  "arrays": {
    "welcome.examples": [
      {
        "text": "Quais seguros vocês oferecem?",
        "systemPrompt": "Liste os tipos de seguros disponíveis na HDI SEGUROS.",
        "backgroundColor": "#009144",
        "image": "https://www.hdiseguros.com.br/uploads/home/banner/banner-siteinstitucional-07-11-2025-12-47.png"
      },
      {
        "text": "Como faço para acionar meu seguro?",
        "systemPrompt": "Explique o processo para acionar um seguro na HDI SEGUROS.",
        "backgroundColor": "#26a260",
        "image": "https://www.hdiseguros.com.br/uploads/home/destaques-servicos/assist-24h-25-10-2022-14-20.jpg"
      },
      {
        "text": "Quais são os telefones úteis?",
        "systemPrompt": "Liste os telefones úteis disponíveis na HDI SEGUROS.",
        "backgroundColor": "#4db27c",
        "image": "https://www.hdiseguros.com.br/uploads/home/destaques/site-hdi-telefones-uteis-03-02-2020-16-36.png"
      },
      {
        "text": "Como funciona o aplicativo HDI?",
        "systemPrompt": "Explique como usar o aplicativo HDI SEGUROS.",
        "backgroundColor": "#73c398",
        "image": "https://www.hdiseguros.com.br/assets/portal/img/banners/aplicativo.png"
      }
    ],
    "feedback.positive.options": [
      "Fácil de usar",
      "Informações claras",
      "Atendimento rápido",
      "Design agradável",
      "Outro"
    ],
    "feedback.negative.options": [
      "Dificuldade de navegação",
      "Informações confusas",
      "Atendimento demorado",
      "Problemas técnicos",
      "Outro"
    ]
  },
  "assets": {
    "icons": {
      "company": "https://www.hdiseguros.com.br/assets/portal/img/banners/aplicativo.png"
    }
  },
  "visualProfile": {
    "sendIconIconColor": "#ffffff",
    "sendIconBackgroundColor": "#522752"
  },
  "theme": {
    "--welcome-input-order": "3",
    "--welcome-cards-order": "2",
    "--welcome-heading-size-desktop": "2rem",
    "--welcome-heading-size-mobile": "1.5rem",
    "--welcome-heading-weight": "bold",
    "--welcome-heading-text-align": "center",
    "--welcome-subheading-size-desktop": "1rem",
    "--welcome-subheading-size-mobile": "0.875rem",
    "--welcome-subheading-text-align": "center",
    "--welcome-padding": "24px",
    "--prompt-suggestion-background": "#522752",
    "--prompt-suggestion-background-hover": "#522752",
    "--prompt-suggestion-text-color": "#522752",
    "--prompt-suggestion-border-color": "#522752",
    "--font-family": "'HDI-Regular', 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
    "--color-primary": "#009144",
    "--color-text": "#522752",
    "--line-height-body": "1.6",
    "--main-container-background": "#ffffff",
    "--input-height": "48px",
    "--input-height-mobile": "40px",
    "--input-border-radius": "8px",
    "--input-border-radius-mobile": "6px",
    "--input-background": "#ffffff",
    "--input-outline-color": "#d9d9d9",
    "--input-outline-width": "1px",
    "--input-box-shadow": "0px 2px 4px rgba(0, 0, 0, 0.1)",
    "--input-focus-outline-width": "2px",
    "--input-focus-outline-color": "#009144",
    "--input-font-size": "16px",
    "--input-font-weight": "400",
    "--input-text-color": "#515151",
    "--input-button-height": "36px",
    "--input-button-width": "36px",
    "--submit-button-fill-color": "#ffffff",
    "--submit-button-fill-color-disabled": "#CCCCCC",
    "--color-button-submit": "#009144",
    "--color-button-submit-hover": "#522752",
    "--input-button-border-radius": "8px",
    "--button-disabled-background": "#F0F0F0",
    "--disclaimer-color": "#515151",
    "--disclaimer-font-size": "12px",
    "--disclaimer-font-weight": "400",
    "--message-user-background": "#009144",
    "--message-user-text": "#ffffff",
    "--message-border-radius": "8px",
    "--message-padding": "16px",
    "--message-concierge-background": "#f3f3f3",
    "--message-concierge-text": "#000000",
    "--message-max-width": "100%",
    "--chat-interface-max-width": "768px",
    "--message-blocker-height": "48px",
    "--loading-message-background": "#d9d9d9",
    "--loading-dot-background": "#626262",
    "--color-text-muted": "#626262",
    "--citations-text-font-weight": "400",
    "--citations-desktop-button-font-size": "14px",
    "--feedback-icon-btn-background": "#f0f0f0",
    "--feedback-icon-btn-hover-background": "#e6e6e6",
    "--feedback-icon-btn-size-desktop": "40px",
    "--feedback-container-gap": "16px",
    "--multimodal-card-box-shadow": "0px 4px 8px rgba(0, 0, 0, 0.1)",
    "--border-radius-card": "8px",
    "--button-height-s": "36px",
    "--button-primary-background": "#009144",
    "--button-primary-text": "#ffffff",
    "--button-primary-hover": "#522752",
    "--button-secondary-border": "1px solid #009144",
    "--button-secondary-text": "#009144",
    "--button-secondary-hover": "#007a37",
    "--color-button-secondary-hover-text": "#ffffff",
    "--privacy-notice-background": "#f0f0f0",
    "--privacy-notice-padding": "16px",
    "--privacy-notice-title-color": "#626262",
    "--privacy-notice-text-color": "#626262",
    "--privacy-notice-text-font-size": "12px",
    "--privacy-notice-title-font-size": "14px",
    "--message-concierge-link-decoration": "underline",
    "--color-secondary": "#e60115",
    "--prompt-suggestion-button-background": "#d9d9d9",
    "--prompt-pill-background": "#e60115",
    "--button-primary-mobile-background": "#522752",
    "--button-primary-mobile-hover": "#522752",
    "--main-container-mobile-background": "#ffffff",
    "--message-concierge-border-width": "1px",
    "--message-concierge-link-color": "#009144",
    "--prompt-suggestion-button-border-radius": "20px",
    "--prompt-suggestion-button-padding": "8px 16px",
    "--prompt-suggestions-container-gap": "12px",
    "--card-background": "#e60115",
    "--card-text-font-size": "14px",
    "--card-text-padding": "16px",
    "--chat-container-background": "#ffffff",
    "--message-blocker-background": "#ffffff",
    "--card-text-color": "#ffffff",
    "--prompt-pill-border-color": "#e60115",
    "--prompt-pill-text-color": "#000000",
    "--prompt-suggestion-button-text-color": "#626262",
    "--prompt-suggestion-button-background-hover": "#d9d9d9",
    "--welcome-heading-text-color": "#000000",
    "--welcome-subheading-text-color": "#000000",
    "--welcome-header-order": "1",
    "--prompt-suggestions-flex-direction": "row",
    "--prompt-suggestions-flex-wrap": "wrap"
  }
};
