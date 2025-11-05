import LoadingIcon from "../icons/LoadingIcon";

interface LoaderProps {
  message: string;
  subMessage?: string;
}

export function Loader({ message, subMessage }: LoaderProps) {
  return (
    <div className="m-auto flex flex-col items-center justify-center p-8">
      <LoadingIcon className="animate-spin mb-4"/>
      <div className="text-lg">{message}</div>
      {subMessage && (
        <div className="mt-2 text-sm text-gray-500">{subMessage}</div>
      )}
    </div>
  );
}
