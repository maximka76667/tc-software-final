import { lazy, memo, Suspense } from "react";
import { useWebSocketStore } from "../store";
import { Layout } from "react-grid-layout";

import { useShallow } from "zustand/react/shallow";
import SuspenseLoading from "../components/SuspenseLoading";
import { DraggableGrid, GridItem } from "../components/DraggableGrid";
import { useLayoutPersistence } from "../hooks/useLayoutPersistence";

// Lazy load the components
const Charts = lazy(() => import("../components/Control/Charts/Charts"));
const MessagesBox = lazy(
  () => import("../components/Control/MessagesBox/MessagesBox")
);
const StatusBox = lazy(
  () => import("../components/Control/StatusBox/StatusBox")
);
const Reconnect = lazy(
  () => import("../components/Control/Reconnect/Reconnect")
);
const CommandsBox = lazy(
  () => import("../components/Control/CommandsBox/CommandsBox")
);
const CurrentState = lazy(
  () => import("../components/Control/CurrentState/CurrentState")
);

interface ControlProps {
  reconnect: () => void;
  sendCommand: (message: string) => void;
}

// Default layout configuration
const defaultLayouts = {
  lg: [
    { i: 'charts', x: 0, y: 0, w: 8, h: 12, minW: 6, minH: 8 },
    { i: 'status', x: 8, y: 0, w: 4, h: 2, minW: 2, minH: 1 },
    { i: 'reconnect', x: 8, y: 2, w: 4, h: 2, minW: 2, minH: 1 },
    { i: 'commands', x: 8, y: 4, w: 4, h: 3, minW: 2, minH: 2 },
    { i: 'currentState', x: 8, y: 7, w: 4, h: 3, minW: 2, minH: 2 },
    { i: 'messages', x: 8, y: 10, w: 4, h: 4, minW: 2, minH: 3 },
  ],
  md: [
    { i: 'charts', x: 0, y: 0, w: 6, h: 10, minW: 4, minH: 6 },
    { i: 'status', x: 6, y: 0, w: 4, h: 2, minW: 2, minH: 1 },
    { i: 'reconnect', x: 6, y: 2, w: 4, h: 2, minW: 2, minH: 1 },
    { i: 'commands', x: 6, y: 4, w: 4, h: 3, minW: 2, minH: 2 },
    { i: 'currentState', x: 6, y: 7, w: 4, h: 3, minW: 2, minH: 2 },
    { i: 'messages', x: 0, y: 10, w: 10, h: 4, minW: 4, minH: 3 },
  ],
  sm: [
    { i: 'charts', x: 0, y: 0, w: 6, h: 8, minW: 4, minH: 6 },
    { i: 'status', x: 0, y: 8, w: 6, h: 2, minW: 2, minH: 1 },
    { i: 'reconnect', x: 0, y: 10, w: 6, h: 2, minW: 2, minH: 1 },
    { i: 'commands', x: 0, y: 12, w: 6, h: 3, minW: 2, minH: 2 },
    { i: 'currentState', x: 0, y: 15, w: 6, h: 3, minW: 2, minH: 2 },
    { i: 'messages', x: 0, y: 18, w: 6, h: 4, minW: 2, minH: 3 },
  ],
  xs: [
    { i: 'charts', x: 0, y: 0, w: 4, h: 8, minW: 2, minH: 6 },
    { i: 'status', x: 0, y: 8, w: 4, h: 2, minW: 2, minH: 1 },
    { i: 'reconnect', x: 0, y: 10, w: 4, h: 2, minW: 2, minH: 1 },
    { i: 'commands', x: 0, y: 12, w: 4, h: 3, minW: 2, minH: 2 },
    { i: 'currentState', x: 0, y: 15, w: 4, h: 3, minW: 2, minH: 2 },
    { i: 'messages', x: 0, y: 18, w: 4, h: 4, minW: 2, minH: 3 },
  ],
  xxs: [
    { i: 'charts', x: 0, y: 0, w: 2, h: 8, minW: 2, minH: 6 },
    { i: 'status', x: 0, y: 8, w: 2, h: 2, minW: 2, minH: 1 },
    { i: 'reconnect', x: 0, y: 10, w: 2, h: 2, minW: 2, minH: 1 },
    { i: 'commands', x: 0, y: 12, w: 2, h: 3, minW: 2, minH: 2 },
    { i: 'currentState', x: 0, y: 15, w: 2, h: 3, minW: 2, minH: 2 },
    { i: 'messages', x: 0, y: 18, w: 2, h: 4, minW: 2, minH: 3 },
  ],
};

const Control = ({
  // reconnect,
  sendCommand,
}: ControlProps) => {
  const { data } = useWebSocketStore(
    useShallow((state) => ({ data: state.data }))
  );

  const { layouts, saveLayouts, resetLayouts } = useLayoutPersistence({
    storageKey: 'control-panel-layouts',
    defaultLayouts,
  });

  const handleLayoutChange = (layout: Layout[], layouts: { [key: string]: Layout[] }) => {
    saveLayouts(layouts);
  };

  return (
    <div className="w-full">
      {/* Layout controls */}
      <div className="flex justify-between items-center mb-4 px-4">
        <h2 className="text-xl font-semibold text-gray-800">Control Panel</h2>
        <button
          onClick={resetLayouts}
          className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded transition-colors"
        >
          Reset Layout
        </button>
      </div>

      <DraggableGrid
        layouts={layouts}
        onLayoutChange={handleLayoutChange}
        rowHeight={50}
        margin={[10, 10]}
        containerPadding={[10, 10]}
      >
        <div key="charts">
          <GridItem title="Charts" className="h-full">
            <Suspense fallback={<SuspenseLoading />}>
              <Charts data={data as unknown as { [key: string]: number }} />
            </Suspense>
          </GridItem>
        </div>

        <div key="status">
          <GridItem title="Connection Status" className="h-full">
            <Suspense fallback={<SuspenseLoading />}>
              <StatusBox />
            </Suspense>
          </GridItem>
        </div>

        <div key="reconnect">
          <GridItem title="Connection Control" className="h-full">
            <Suspense fallback={<SuspenseLoading />}>
              <Reconnect />
            </Suspense>
          </GridItem>
        </div>

        <div key="commands">
          <GridItem title="Commands" className="h-full">
            <Suspense fallback={<SuspenseLoading />}>
              <CommandsBox sendCommand={sendCommand} />
            </Suspense>
          </GridItem>
        </div>

        <div key="currentState">
          <GridItem title="Current State" className="h-full">
            <Suspense fallback={<SuspenseLoading />}>
              <CurrentState />
            </Suspense>
          </GridItem>
        </div>

        <div key="messages">
          <GridItem title="Messages" className="h-full">
            <Suspense fallback={<SuspenseLoading />}>
              <MessagesBox />
            </Suspense>
          </GridItem>
        </div>
      </DraggableGrid>
    </div>
  );
};

export default memo(Control);
