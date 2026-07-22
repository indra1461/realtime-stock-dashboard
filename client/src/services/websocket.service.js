class WebSocketService {

    constructor() {
        this.socket = null;
        this.listeners = new Set();
    }

    connect() {

        if (this.socket) {
            return;
        }

        this.socket = new WebSocket(WS_URL);

        this.socket.onopen = () => {
            console.log("✅ Connected");
        };

        this.socket.onmessage = (event) => {

            try {

                const message = JSON.parse(event.data);

                this.listeners.forEach((listener) => {
                    listener(message);
                });

            } catch (error) {
               console.error("Failed to parse WebSocket message:", error);
            }

        };

    }

    disconnect() {

    if (!this.socket) {
        return;
    }
    this.socket.close();
    this.socket = null;

}

    subscribe(listener) {

        this.listeners.add(listener);

        return () => {
            this.listeners.delete(listener);
        };

    }

}
const websocketService = new WebSocketService();
export default websocketService;