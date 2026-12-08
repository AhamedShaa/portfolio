import {
  siAmazonwebservices, siAnthropic, siD3dotjs, siDocker, siFastapi, siGithub, siHuggingface, siLangchain,
  siMlflow, siMongodb, siN8n, siNextdotjs, siOpenai, siPostgresql, siPython, siPytorch, siRedis, siStreamlit,
  siTensorflow, siTerraform, siTypescript,
} from 'simple-icons'

type SI = { path: string; hex: string; title: string }

const map: Record<string, SI> = {
  Python: siPython, PyTorch: siPytorch, 'Hugging Face': siHuggingface, LangChain: siLangchain, LangGraph: siLangchain,
  Claude: siAnthropic, Anthropic: siAnthropic, OpenAI: siOpenai, FastAPI: siFastapi, 'Next.js': siNextdotjs,
  TypeScript: siTypescript, Docker: siDocker, Terraform: siTerraform, AWS: siAmazonwebservices, Redis: siRedis,
  MongoDB: siMongodb, PostgreSQL: siPostgresql, MLflow: siMlflow, n8n: siN8n, TensorFlow: siTensorflow,
  GitHub: siGithub, Streamlit: siStreamlit, 'D3.js': siD3dotjs,
}

/** Brand logo from Simple Icons. `brand` uses the official colour; otherwise inherits currentColor. Falls back to a monogram. */
export default function BrandIcon({ name, size = 16, brand = false, className = '' }: { name: string; size?: number; brand?: boolean; className?: string }) {
  const icon = map[name]
  if (!icon) {
    return (
      <span
        aria-hidden
        style={{ width: size, height: size, fontSize: size * 0.5 }}
        className={`inline-grid shrink-0 place-items-center rounded-md bg-gradient-primary font-bold text-white ${className}`}
      >
        {name.slice(0, 2)}
      </span>
    )
  }
  return (
    <svg role="img" aria-hidden viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} style={brand ? { fill: `#${icon.hex}` } : undefined}>
      <path d={icon.path} />
    </svg>
  )
}
