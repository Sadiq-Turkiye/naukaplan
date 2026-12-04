'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PtxScene from '@/components/home/PtxScene';
import styles from '@/components/home/PtxEcosystem.module.css';
import { PTX_NODES, PTX_ZONES, SYSTEM_DESCRIPTION } from '@/lib/system';

const NODE_BY_ID = new Map(PTX_NODES.map((node) => [node.id, node]));
const ZONE_BY_ID = new Map(PTX_ZONES.map((zone) => [zone.id, zone.label]));

function relatedNames(ids, emptyLabel) {
  if (!ids.length) return emptyLabel;
  return ids.map((id) => NODE_BY_ID.get(id)?.title || id).join(', ');
}

export default function SystemDiagram({ intro = false }) {
  const figureRef = useRef(null);
  const viewportRef = useRef(null);
  const tooltipRef = useRef(null);
  const nodeRefs = useRef(new Map());
  const startedRef = useRef(!intro);
  const finishedRef = useRef(!intro);
  const completeEntranceRef = useRef(() => {});
  const reactId = useId().replace(/:/g, '');
  const [armed, setArmed] = useState(false);
  const [entered, setEntered] = useState(!intro);
  const [instant, setInstant] = useState(!intro);
  const [introComplete, setIntroComplete] = useState(!intro);
  const [paused, setPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [focusedId, setFocusedId] = useState(null);
  const [lockedId, setLockedId] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({
    nodeId: null,
    left: 0,
    top: 0,
    placement: 'top',
    maxHeight: null,
  });

  const activeId = lockedId || focusedId || hoveredId;
  const activeNode = activeId ? NODE_BY_ID.get(activeId) : null;
  const titleId = `ptx-title-${reactId}`;
  const descriptionId = `ptx-description-${reactId}`;
  const captionId = `ptx-caption-${reactId}`;
  const instructionsId = `ptx-scroll-instructions-${reactId}`;
  const detailsIdPrefix = `ptx-node-details-${reactId}`;
  const markerId = `ptx-arrow-${reactId}`;
  const shadowId = `ptx-shadow-${reactId}`;

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return undefined;

    if (!intro) {
      const handleVisibility = () => setPaused(document.hidden);
      const frame = requestAnimationFrame(handleVisibility);
      document.addEventListener('visibilitychange', handleVisibility);
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener('visibilitychange', handleVisibility);
      };
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer;

    const prepareRoutes = () => {
      figure.querySelectorAll('[data-route-draw]').forEach((path) => {
        path.style.setProperty('--route-length', String(path.getTotalLength()));
      });
    };

    const completeImmediately = (skipAnimation = false) => {
      if (finishedRef.current) return;
      prepareRoutes();
      startedRef.current = true;
      if (skipAnimation) {
        finishedRef.current = true;
        setInstant(true);
        setIntroComplete(true);
      }
      setEntered(true);
      observer?.disconnect();
    };

    completeEntranceRef.current = completeImmediately;

    const setUpEntrance = () => {
      if (observer) observer.disconnect();
      if (media.matches) {
        completeImmediately(true);
        return;
      }
      if (startedRef.current) {
        return;
      }

      if (!('IntersectionObserver' in window)) {
        completeImmediately();
        return;
      }

      setArmed(true);
      observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || entry.intersectionRatio < 0.28) return;
        prepareRoutes();
        startedRef.current = true;
        setEntered(true);
        observer.disconnect();
      }, { threshold: [0.28] });
      observer.observe(figure);
    };

    const handleVisibility = () => setPaused(document.hidden);
    const handleMotionPreference = () => setUpEntrance();

    const frame = requestAnimationFrame(() => {
      setPaused(document.hidden);
      setUpEntrance();
    });
    document.addEventListener('visibilitychange', handleVisibility);
    media.addEventListener('change', handleMotionPreference);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      completeEntranceRef.current = () => {};
      document.removeEventListener('visibilitychange', handleVisibility);
      media.removeEventListener('change', handleMotionPreference);
    };
  }, [intro]);

  const handleNodeRef = useCallback((nodeId, element) => {
    if (element) nodeRefs.current.set(nodeId, element);
    else nodeRefs.current.delete(nodeId);
  }, []);

  const handleIntroComplete = useCallback(() => {
    finishedRef.current = true;
    setIntroComplete(true);
  }, []);

  const dismissInteraction = useCallback(() => {
    setLockedId(null);
    setHoveredId(null);
    setFocusedId(null);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!activeId) return;
      if (event.target instanceof Element && event.target.closest('[data-ptx-node-control]')) return;
      dismissInteraction();
    };
    const handleEscape = (event) => {
      if (event.key !== 'Escape' || !activeId) return;
      dismissInteraction();
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [activeId, dismissInteraction]);

  const updateTooltipPosition = useCallback(() => {
    if (!activeId || !tooltipRef.current) return;
    const trigger = nodeRefs.current.get(activeId);
    if (!trigger) return;

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const visualViewport = window.visualViewport;
    const viewportLeft = visualViewport?.offsetLeft || 0;
    const viewportTop = visualViewport?.offsetTop || 0;
    const viewportRight = viewportLeft + (visualViewport?.width || window.innerWidth);
    const viewportBottom = viewportTop + (visualViewport?.height || window.innerHeight);
    const gutter = 12;
    const gap = 14;
    const centerX = triggerRect.left + triggerRect.width / 2;
    const centerY = triggerRect.top + triggerRect.height / 2;
    const spaces = {
      top: triggerRect.top - viewportTop - gap - gutter,
      bottom: viewportBottom - triggerRect.bottom - gap - gutter,
      right: viewportRight - triggerRect.right - gap - gutter,
      left: triggerRect.left - viewportLeft - gap - gutter,
    };
    let placement;
    let maxHeight = null;

    if (spaces.top >= tooltipRect.height) placement = 'top';
    else if (spaces.bottom >= tooltipRect.height) placement = 'bottom';
    else if (spaces.right >= tooltipRect.width) placement = 'right';
    else if (spaces.left >= tooltipRect.width) placement = 'left';
    else {
      placement = spaces.top >= spaces.bottom ? 'top' : 'bottom';
      maxHeight = Math.max(48, Math.floor(spaces[placement]));
    }

    const effectiveHeight = Math.min(tooltipRect.height, maxHeight || tooltipRect.height);
    let left = centerX - tooltipRect.width / 2;
    let top = placement === 'top'
      ? triggerRect.top - effectiveHeight - gap
      : triggerRect.bottom + gap;

    if (placement === 'right' || placement === 'left') {
      left = placement === 'right'
        ? triggerRect.right + gap
        : triggerRect.left - tooltipRect.width - gap;
      top = centerY - effectiveHeight / 2;
    }

    const minimumLeft = viewportLeft + gutter;
    const maximumLeft = Math.max(minimumLeft, viewportRight - tooltipRect.width - gutter);
    const minimumTop = viewportTop + gutter;
    const maximumTop = Math.max(minimumTop, viewportBottom - effectiveHeight - gutter);
    left = Math.min(Math.max(left, minimumLeft), maximumLeft);
    top = Math.min(Math.max(top, minimumTop), maximumTop);
    setTooltipPosition({ nodeId: activeId, left, top, placement, maxHeight });
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return undefined;
    let frame = 0;
    const schedulePosition = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateTooltipPosition);
    };
    const visualViewport = window.visualViewport;

    schedulePosition();
    window.addEventListener('resize', schedulePosition);
    window.addEventListener('scroll', schedulePosition, true);
    visualViewport?.addEventListener('resize', schedulePosition);
    visualViewport?.addEventListener('scroll', schedulePosition);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedulePosition);
      window.removeEventListener('scroll', schedulePosition, true);
      visualViewport?.removeEventListener('resize', schedulePosition);
      visualViewport?.removeEventListener('scroll', schedulePosition);
    };
  }, [activeId, lockedId, updateTooltipPosition]);

  const handleViewportKeyDown = (event) => {
    if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    viewportRef.current?.scrollBy({
      left: event.key === 'ArrowRight' ? 140 : -140,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const handleNodeEnter = (nodeId, event) => {
    if (event.pointerType !== 'touch') setHoveredId(nodeId);
  };

  const handleNodeLeave = (nodeId) => {
    setHoveredId((current) => (current === nodeId ? null : current));
  };

  const handleNodeFocus = (nodeId) => {
    completeEntranceRef.current(true);
    const viewport = viewportRef.current;
    const trigger = nodeRefs.current.get(nodeId);
    if (viewport && trigger && viewport.scrollWidth > viewport.clientWidth) {
      const viewportRect = viewport.getBoundingClientRect();
      const triggerRect = trigger.getBoundingClientRect();
      const delta = triggerRect.left + triggerRect.width / 2
        - (viewportRect.left + viewportRect.width / 2);
      if (Math.abs(delta) > viewportRect.width * 0.32) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        viewport.scrollBy({ left: delta, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
    setFocusedId(nodeId);
  };

  const handleNodeBlur = (nodeId) => {
    setFocusedId((current) => (current === nodeId ? null : current));
  };

  const handleNodeToggle = (nodeId) => {
    completeEntranceRef.current(true);
    setLockedId((current) => (current === nodeId ? null : nodeId));
  };

  const figureClassName = [
    styles.figure,
    !intro ? styles.ambient : '',
    armed ? styles.armed : '',
    entered ? styles.entered : '',
    instant ? styles.instant : '',
    introComplete ? styles.interactive : '',
    paused ? styles.paused : '',
  ].filter(Boolean).join(' ');

  return (
    <figure ref={figureRef} className={figureClassName} aria-labelledby={captionId}>
      <div
        ref={viewportRef}
        className={styles.viewport}
        role="region"
        tabIndex="0"
        aria-label="Interactive Power-to-X ecosystem diagram"
        aria-describedby={instructionsId}
        onKeyDown={handleViewportKeyDown}
        onFocus={(event) => {
          if (event.target === event.currentTarget) completeEntranceRef.current(true);
        }}
      >
        <div className={styles.canvas}>
          <PtxScene
            titleId={titleId}
            descriptionId={descriptionId}
            markerId={markerId}
            shadowId={shadowId}
            detailsIdPrefix={detailsIdPrefix}
            activeId={activeId}
            lockedId={lockedId}
            interactive={introComplete}
            onNodeRef={handleNodeRef}
            onNodeEnter={handleNodeEnter}
            onNodeLeave={handleNodeLeave}
            onNodeFocus={handleNodeFocus}
            onNodeBlur={handleNodeBlur}
            onNodeToggle={handleNodeToggle}
            onDismiss={dismissInteraction}
            onIntroComplete={handleIntroComplete}
          />
        </div>
      </div>
      <p className={styles.swipeHint} aria-hidden="true">Swipe or scroll to explore the full system</p>
      <span id={instructionsId} className="sr-only">
        Scrollable diagram. Use the left and right arrow keys, swipe, or scroll to explore. Tab to move through process nodes.
      </span>
      <div className="sr-only">
        {PTX_NODES.map((node) => (
          <p id={`${detailsIdPrefix}-${node.id}`} key={node.id}>
            {node.description} Inputs: {relatedNames(node.inputs, 'external source')}. Outputs: {relatedNames(node.outputs, 'final system outcome')}.
          </p>
        ))}
      </div>
      <figcaption id={captionId} className="sr-only">{SYSTEM_DESCRIPTION}</figcaption>

      {activeNode && typeof document !== 'undefined' && createPortal(
        <aside
          ref={tooltipRef}
          className={styles.tooltip}
          role="tooltip"
          aria-hidden="true"
          data-placement={tooltipPosition.placement}
          data-ready={tooltipPosition.nodeId === activeId}
          style={{
            left: tooltipPosition.left,
            top: tooltipPosition.top,
            maxHeight: tooltipPosition.maxHeight || undefined,
          }}
        >
          <span className={styles.tooltipEyebrow}>{ZONE_BY_ID.get(activeNode.zone)}</span>
          <strong className={styles.tooltipTitle}>{activeNode.title}</strong>
          <p>{activeNode.description}</p>
          <dl className={styles.tooltipRoutes}>
            <div>
              <dt>Inputs</dt>
              <dd>{relatedNames(activeNode.inputs, 'External source')}</dd>
            </div>
            <div>
              <dt>Outputs</dt>
              <dd>{relatedNames(activeNode.outputs, 'Final system outcome')}</dd>
            </div>
          </dl>
          {lockedId === activeId && <span className={styles.tooltipPinned}>Pinned · press Escape to close</span>}
        </aside>,
        document.body,
      )}
    </figure>
  );
}
