import { SerialPort } from 'serialport';
import { ReadlineParser } from '@serialport/parser-readline';
import { RFIDTag } from '../types/rfid';

class RFIDReader {
    private port: SerialPort;
    private parser: ReadlineParser;

    constructor(portPath: string, baudRate: number = 9600) {
        this.port = new SerialPort({ 
            path: portPath, 
            baudRate: baudRate,
            autoOpen: false,
            dataBits: 8,
            stopBits: 1,
            parity: 'none'
        });

        this.parser = this.port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

        this.port.on('error', (error) => {
            console.error('Serial port error:', error);
        });

        this.parser.on('data', (data: string) => {
        });
    }

    public open(): Promise<void> {
        return new Promise((resolve, reject) => {
            this.port.open((err) => {
                if (err) {
                    reject(err);
                } else {
                    console.log('Serial port opened successfully');
                    resolve();
                }
            });
        });
    }

    public close(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (this.port.isOpen) {
                this.port.close((err) => {
                    if (err) {
                        reject(err);
                    } else {
                        console.log('Serial port closed successfully');
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        });
    }

    public isPortOpen(): boolean {
        return this.port.isOpen;
    }

    public onTagRead(callback: (tag: RFIDTag) => void): void {
        let currentTag: RFIDTag = {
            hexUid: '',
        };

        const handleData = (data: string) => {
            console.log('Raw data received:', data); // Debug log

            if (data.startsWith('UID:')) {
                currentTag.hexUid = data.trim();
                console.log(`UID Received: ${currentTag.hexUid}`);
                
                // Add timeout for ASCII data
                const asciiTimeout = setTimeout(() => {
                    console.log('ASCII data timeout');
                    callback(currentTag);
                }, 1000);

                // Listen for the next line containing ASCII data
                this.parser.once('data', (asciiData) => {
                    clearTimeout(asciiTimeout);
                    if (asciiData.startsWith('ASCII:')) {
                        // Direct assignment since Arduino sends ASCII
                        currentTag.data = asciiData.replace('ASCII:', '').trim();
                        console.log(`ASCII Data Received: ${currentTag.data}`);
                        callback(currentTag);
                    }
                });
            }
        };

        this.parser.once('data', handleData);
    }

    public onPortClose(callback: () => void): void {
        this.port.on('close', callback);
    }
}

export default RFIDReader;