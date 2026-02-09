"use client";

import { Component, type ReactNode } from "react";
import { FallbackView } from "./fallback-view";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class GlobeErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <FallbackView />;
    }
    return this.props.children;
  }
}
