import "solid-js";

declare module "solid-js" {
  namespace JSX {
    interface InputHTMLAttributes<T> extends JSX.HTMLAttributes<T> {
      webkitdirectory?: boolean;
      directory?: boolean;
    }
  }
}
