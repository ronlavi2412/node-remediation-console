import "react-router";

declare module "react-router" {
  export function useNavigate(): (to: string | number) => void;
}
