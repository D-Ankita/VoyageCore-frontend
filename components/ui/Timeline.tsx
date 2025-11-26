import { ReactNode } from 'react';

interface TimelineItemProps {
  time: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  isLast?: boolean;
}

export function TimelineItem({
  time,
  title,
  description,
  icon,
  isLast = false,
}: TimelineItemProps) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600">
          {icon || <div className="h-2 w-2 rounded-full bg-primary-600" />}
        </div>
        {!isLast && <div className="h-full w-0.5 bg-gray-200 my-1" />}
      </div>
      <div className="pb-8 flex-1">
        <p className="text-sm text-gray-500 mb-1">{time}</p>
        <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
        {description && <p className="text-sm text-gray-600">{description}</p>}
      </div>
    </div>
  );
}

interface TimelineProps {
  children: ReactNode;
}

export function Timeline({ children }: TimelineProps) {
  return <div className="space-y-0">{children}</div>;
}

