import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getApiUrl, testConnection } from '@/lib/api';

interface ConnectionStatus {
    isConnected: boolean;
    message: string;
    target: string;
    apiUrl: string;
    lastChecked: Date | null;
    responseTime: number | null;
}

export function ConnectionMonitor() {
    const [status, setStatus] = useState<ConnectionStatus>({
        isConnected: false,
        message: 'Checking connection...',
        target: '',
        apiUrl: getApiUrl(),
        lastChecked: null,
        responseTime: null,
    });

    const [isChecking, setIsChecking] = useState(false);

    const checkConnection = async () => {
        setIsChecking(true);
        const startTime = performance.now();

        try {
            const response = await testConnection();
            const endTime = performance.now();
            const responseTime = Math.round(endTime - startTime);

            if (response.status === 200 && response.data) {
                setStatus({
                    isConnected: true,
                    message: response.data.message || 'Connected',
                    target: response.data.target || '',
                    apiUrl: getApiUrl(),
                    lastChecked: new Date(),
                    responseTime,
                });
            } else {
                setStatus({
                    isConnected: false,
                    message: response.error || 'Connection failed',
                    target: '',
                    apiUrl: getApiUrl(),
                    lastChecked: new Date(),
                    responseTime: null,
                });
            }
        } catch (error) {
            setStatus({
                isConnected: false,
                message: 'Backend unreachable',
                target: '',
                apiUrl: getApiUrl(),
                lastChecked: new Date(),
                responseTime: null,
            });
        } finally {
            setIsChecking(false);
        }
    };

    useEffect(() => {
        checkConnection();
        // Check connection every 30 seconds
        const interval = setInterval(checkConnection, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <span className="text-2xl">🚀</span>
                    Antigravity Connection Status
                </h3>
                <button
                    onClick={checkConnection}
                    disabled={isChecking}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white rounded-lg transition-colors text-sm font-medium"
                >
                    {isChecking ? 'Checking...' : 'Refresh'}
                </button>
            </div>

            <div className="space-y-4">
                {/* Connection Status Badge */}
                <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-400 font-medium">Status:</span>
                    <Badge
                        variant={status.isConnected ? 'default' : 'destructive'}
                        className={`${status.isConnected
                            ? 'bg-green-600 hover:bg-green-700'
                            : 'bg-red-600 hover:bg-red-700'
                            } text-white`}
                    >
                        <span className="flex items-center gap-2">
                            <span
                                className={`w-2 h-2 rounded-full ${status.isConnected ? 'bg-green-300 animate-pulse' : 'bg-red-300'
                                    }`}
                            />
                            {status.isConnected ? 'Connected' : 'Disconnected'}
                        </span>
                    </Badge>
                </div>

                {/* Message */}
                <div className="flex items-start gap-3">
                    <span className="text-sm text-slate-400 font-medium min-w-[80px]">Message:</span>
                    <span className="text-sm text-white">{status.message}</span>
                </div>

                {/* Target App */}
                {status.target && (
                    <div className="flex items-start gap-3">
                        <span className="text-sm text-slate-400 font-medium min-w-[80px]">Target:</span>
                        <a
                            href={`https://${status.target}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-blue-400 hover:text-blue-300 underline"
                        >
                            {status.target}
                        </a>
                    </div>
                )}

                {/* API URL */}
                <div className="flex items-start gap-3">
                    <span className="text-sm text-slate-400 font-medium min-w-[80px]">API URL:</span>
                    <code className="text-sm text-emerald-400 bg-slate-950 px-2 py-1 rounded">
                        {status.apiUrl}
                    </code>
                </div>

                {/* Response Time */}
                {status.responseTime !== null && (
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-400 font-medium min-w-[80px]">Response:</span>
                        <span className="text-sm text-white">
                            {status.responseTime}ms
                            {status.responseTime < 100 && (
                                <span className="ml-2 text-green-400">⚡ Fast</span>
                            )}
                            {status.responseTime >= 100 && status.responseTime < 500 && (
                                <span className="ml-2 text-yellow-400">⚠ Normal</span>
                            )}
                            {status.responseTime >= 500 && (
                                <span className="ml-2 text-red-400">🐌 Slow</span>
                            )}
                        </span>
                    </div>
                )}

                {/* Last Checked */}
                {status.lastChecked && (
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-400 font-medium min-w-[80px]">Last Check:</span>
                        <span className="text-sm text-slate-300">
                            {status.lastChecked.toLocaleTimeString()}
                        </span>
                    </div>
                )}
            </div>

            {/* Documentation Link */}
            {status.isConnected && (
                <div className="mt-6 pt-4 border-t border-slate-700">
                    <a
                        href={`${status.apiUrl}/docs`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                        <span>📚</span>
                        <span>View API Documentation</span>
                        <span>→</span>
                    </a>
                </div>
            )}
        </Card>
    );
}
