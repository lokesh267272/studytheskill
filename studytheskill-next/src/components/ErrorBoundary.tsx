"use client";

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
    name?: string;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error(`Uncaught error in ${this.props.name || 'Component'}:`, error, errorInfo);
        this.setState({ errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="p-6 md:p-12 bg-red-50 text-red-900 border-2 border-red-200 rounded-xl m-4 md:m-8 shadow-lg max-w-4xl mx-auto">
                    <div className="flex items-start gap-4 mb-6">
                        <div className="p-3 bg-red-100 rounded-full shrink-0 text-red-600">
                            <AlertTriangle size={32} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black mb-2 tracking-tight">Something went wrong</h2>
                            <div className="font-mono text-sm bg-red-100/50 p-4 rounded border border-red-200 overflow-auto max-h-48 mb-4">
                                <p className="font-bold mb-2">{this.state.error?.toString()}</p>
                                {this.state.errorInfo && (
                                    <pre className="text-xs opacity-75">{this.state.errorInfo.componentStack}</pre>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            onClick={() => window.location.reload()}
                            className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg border-2 border-slate-200 flex items-center gap-2 transition-all"
                        >
                            <RefreshCw size={16} /> Reload Page
                        </button>
                        <button
                            onClick={() => this.setState({ hasError: false, error: null })}
                            className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
