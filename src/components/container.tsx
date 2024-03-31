import clsx from 'clsx'

type ContainerProps<T extends React.ElementType> = {
  as?: T
  id?: string
  className?: string
  children: React.ReactNode
}

export function Container<T extends React.ElementType = 'div'>({
  as,
  id,
  className,
  children,
}: Omit<React.ComponentPropsWithoutRef<T>, keyof ContainerProps<T>> &
  ContainerProps<T>) {
  let Component = as ?? 'div'

  return (
    <Component id={id} className={clsx('mx-auto px-6 lg:px-8', className)}>
      {children}
    </Component>
  )
}
