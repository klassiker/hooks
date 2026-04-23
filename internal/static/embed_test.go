package static_test

import (
	"io/fs"
	"testing"

	"github.com/klassiker/hooks/internal/static"
	"github.com/stretchr/testify/require"
)

func TestDist(t *testing.T) {
	t.Parallel()

	for _, fileSystem := range []fs.FS{
		static.Dist(true),
		static.Dist(false),
	} {
		f, err := fileSystem.Open("index.html")
		require.NoError(t, err)
		require.NotNil(t, f)

		// file is not empty
		bytes, err := f.Read(make([]byte, 2))
		require.NoError(t, err)
		require.Equal(t, 2, bytes)

		require.NoError(t, f.Close())
	}
}
