"use client";

import {
  NovuProvider,
  PopoverNotificationCenter,
  NotificationBell,
} from "@novu/notification-center";

export default function Bell() {
  return (
    <NovuProvider
      subscriberId="user-1"
      applicationIdentifier="Q1DalE9gNNRI"
      backendUrl="http://localhost:3000"
      socketUrl="http://localhost:3002"
    >
      <PopoverNotificationCenter>
        {({ unseenCount }) => (
          <NotificationBell unseenCount={unseenCount} />
        )}
      </PopoverNotificationCenter>
    </NovuProvider>
  );
}