"use client";

import { useEffect } from "react";

const WIDGET_SCRIPT = `
(function() {
  var sellaroWidget = {
    formUrl: "https://sellaro.vercel.app/forms/cmmbh12d7004tpg0pmnh7ny4k",
    button: null,
    modal: null,
    container: null,
    init: function() {
      if (this.button) return;
      var style = document.createElement('style');
      style.textContent = \`
        .sellaro-widget-button {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
          z-index: 999998;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .sellaro-widget-button:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.5);
        }
        .sellaro-widget-button svg {
          width: 28px;
          height: 28px;
          fill: white;
          transition: transform 0.3s ease;
        }
        .sellaro-widget-button:hover svg {
          transform: scale(1.1);
        }
        .sellaro-widget-modal {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 400px;
          min-width: 400px;
          max-width: calc(100vw - 40px);
          height: 80vh;
          min-height: 700px;
          max-height: calc(100vh - 40px);
          z-index: 999999;
          opacity: 0;
          visibility: hidden;
          transform: translateY(20px) scale(0.95);
          transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s;
        }
        .sellaro-widget-modal.active {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
        }
        .sellaro-widget-container {
          position: relative;
          width: 100%;
          height: 100%;
          background: white;
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .sellaro-widget-close {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.1);
          border: none;
          cursor: pointer;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease;
        }
        .sellaro-widget-close:hover {
          background: rgba(0, 0, 0, 0.2);
        }
        .sellaro-widget-close::before,
        .sellaro-widget-close::after {
          content: '';
          position: absolute;
          width: 16px;
          height: 2px;
          background: #374151;
        }
        .sellaro-widget-close::before {
          transform: rotate(45deg);
        }
        .sellaro-widget-close::after {
          transform: rotate(-45deg);
        }
        .sellaro-widget-iframe {
          width: 100%;
          height: 100%;
          border: none;
        }
        @media (max-width: 640px) {
          .sellaro-widget-modal {
            bottom: 0;
            right: 0;
            width: 100%;
            height: 100%;
            max-width: 100%;
            max-height: 100%;
            border-radius: 0;
          }
          .sellaro-widget-modal.active {
            transform: translateY(0) scale(1);
          }
          .sellaro-widget-container {
            border-radius: 0;
          }
        }
      \`;
      document.head.appendChild(style);

      var button = document.createElement('button');
      button.className = 'sellaro-widget-button';
      button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';
      button.onclick = function() { sellaroWidget.open(); };
      document.body.appendChild(button);
      this.button = button;

      var modal = document.createElement('div');
      modal.className = 'sellaro-widget-modal';

      var container = document.createElement('div');
      container.className = 'sellaro-widget-container';

      var closeBtn = document.createElement('button');
      closeBtn.className = 'sellaro-widget-close';
      closeBtn.onclick = function() { sellaroWidget.close(); };

      var iframe = document.createElement('iframe');
      iframe.className = 'sellaro-widget-iframe';
      iframe.src = this.formUrl;
      iframe.setAttribute('sandbox', 'allow-scripts allow-forms allow-same-origin');
      iframe.setAttribute('allow', "camera 'none'; microphone 'none'; geolocation 'none'");
      iframe.setAttribute('referrerpolicy', 'strict-origin');

      container.appendChild(closeBtn);
      container.appendChild(iframe);
      modal.appendChild(container);
      document.body.appendChild(modal);

      this.modal = modal;
      this.container = container;
    },
    open: function() {
      this.button.style.display = 'none';
      setTimeout(function() {
        sellaroWidget.modal.classList.add('active');
      }, 10);
    },
    close: function() {
      this.modal.classList.remove('active');
      setTimeout(function() {
        sellaroWidget.button.style.display = 'flex';
      }, 300);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      sellaroWidget.init();
    });
  } else {
    sellaroWidget.init();
  }
  window.sellaroWidget = sellaroWidget;
})();
`;

export default function SellaroWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.textContent = WIDGET_SCRIPT;
    document.body.appendChild(script);
    return () => {
      script.remove();
      const btn = document.querySelector(".sellaro-widget-button");
      const modal = document.querySelector(".sellaro-widget-modal");
      const style = document.querySelector('style[data-sellaro]');
      btn?.remove();
      modal?.remove();
      style?.remove();
    };
  }, []);

  return null;
}
