import { PROJECTS } from '../data/projects';
import { STACK_LAYERS } from '../data/stackLayers';
import { usePortfolioStore } from '../store/usePortfolioStore';
import styles from './MeshMicroBadge.module.css';

export default function MeshMicroBadge({
  hint = 'Click any layer above to explore my stack.',
}) {
  const activeLayerId = usePortfolioStore((state) => state.activeLayerId);
  const hoveredProjectId = usePortfolioStore((state) => state.hoveredProjectId);
  const setActiveLayer = usePortfolioStore((state) => state.setActiveLayer);

  const hoveredProject = hoveredProjectId
    ? PROJECTS.find((project) => project.id === hoveredProjectId)
    : null;

  const resolvedLayer =
    (hoveredProject
      ? STACK_LAYERS.find((layer) =>
          hoveredProject.id === 'velloxprep'
            ? layer.id === 'service'
            : hoveredProject.heroLayerIds.includes(layer.id),
        )
      : null) ||
    STACK_LAYERS.find((layer) => layer.id === activeLayerId) ||
    STACK_LAYERS[2];

  return (
    <div className={styles.microBadge}>
      <div className={styles.layerRail} role="group" aria-label="Service mesh layer selector">
        {STACK_LAYERS.map((layer) => {
          const isSelected = activeLayerId === layer.id;
          const isProjectHighlighted =
            hoveredProject !== null && hoveredProject.heroLayerIds.includes(layer.id);
          const isActive = isProjectHighlighted || (!hoveredProject && isSelected);

          return (
            <button
              key={layer.id}
              type="button"
              aria-pressed={isSelected}
              className={`${styles.railButton} ${isActive ? styles.railButtonActive : ''}`}
              onClick={() => setActiveLayer(isSelected ? null : layer.id)}
            >
              <span className={styles.railIndex}>0{layer.order}</span>
              <span className={styles.railLabel}>{layer.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={hoveredProject ? `project-${hoveredProject.id}` : resolvedLayer.id}
        className={styles.badgeBody}
        aria-live="polite"
      >
        <div className={styles.badgeHeader}>
          <span className={styles.badgeTitle}>
            {hoveredProject ? hoveredProject.title : resolvedLayer.slabLabel}
          </span>
          <span className={styles.badgeProject}>
            {hoveredProject ? hoveredProject.subtitle : `Used in: ${resolvedLayer.projectLabel}`}
          </span>
        </div>
        <div className={styles.badgePills}>
          {(hoveredProject ? hoveredProject.stack : resolvedLayer.skills).map((item) => (
            <span key={item} className={styles.badgePill}>
              {item}
            </span>
          ))}
        </div>
        <p className={styles.badgeHint}>{hint}</p>
      </div>
    </div>
  );
}
