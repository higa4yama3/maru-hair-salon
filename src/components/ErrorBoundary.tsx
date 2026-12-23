import { Component, ErrorInfo, ReactNode } from "react";
import { BALD } from "../constants/hairstyles";
import { GlobalStyle } from "./GlobalStyle";
import { HairFace } from "./HairFace";

interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // In production, this would log to an external service
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="error-page">
          <GlobalStyle />
          <div className="error-face">
            <HairFace hairstyle={BALD} />
          </div>
          <h1 className="display">エラーが発生しました</h1>
          <p>
            申し訳ありません。予期しないエラーが発生しました。
            <br />
            ページを再読み込みしてお試しください。
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => window.location.reload()}
          >
            再読み込み
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
